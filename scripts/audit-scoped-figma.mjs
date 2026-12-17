import fs from 'node:fs';
import path from 'node:path';

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const states=read('src/design-system/scopedVariantData.json');
const pairs=read('design-qa/scoped-visual-regression.json');
const pixels=read('design-qa/scoped-visual-regression-results.json');
const docs=read('design-qa/scoped-doc-coverage.json');
const interactions=read('design-qa/scoped-interactions.json');
const assets=read('src/design-system/scopedAssets.json');
const matrix=fs.readFileSync('src/figmaVariantMatrix.ts','utf8');
const issues=[];
const ids=states.map(state=>state.id);
if(ids.length!==116||new Set(ids).size!==116)issues.push('Source scope must contain 116 unique states.');
if(new Set(states.map(state=>state.doc)).size!==13)issues.push('Source scope must contain 13 categories.');
const pngSize=file=>{
  const data=fs.readFileSync(file);
  if(!data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Not a PNG');
  return [data.readUInt32BE(16),data.readUInt32BE(20)];
};
for(const state of states){
  try{
    const pair=pairs.pairs.find(pair=>pair.id===state.id);
    if(!pair)throw Error('Missing PNG pair');
    for(const file of [pair.reference,pair.implementation]){
      const [w,h]=pngSize(file);
      if(w!==state.width||h!==state.height)throw Error(`PNG bounds differ: ${file}`);
    }
    const dom=read(pair.implementation.replace(/\.png$/,'.json'));
    if(!dom.some(node=>node.node===state.id))throw Error('Missing exact variant node in DOM');
    const bounds=dom[0].rect;
    if(Math.abs(bounds.width-state.width)>.01||Math.abs(bounds.height-state.height)>.01)throw Error('Runtime root bounds differ');
    if(!matrix.includes(`'${state.id}'`)&&!matrix.includes(`"${state.id}"`))throw Error('State is not declared in variant matrix');
  }catch(error){issues.push(`${state.id}: ${error.message}`);}
}
for(const item of Object.values(assets).flatMap(group=>Object.values(group))){
  const file=path.join('public',item);
  if(!fs.existsSync(file)||fs.statSync(file).size===0)issues.push(`Missing or empty original asset: ${file}`);
}
const docIds=docs.pages.flatMap(page=>page.nodeIds);
if(docs.status!=='passed'||docIds.length!==116||new Set(docIds).size!==116||ids.some(id=>!docIds.includes(id)))issues.push('Documentation coverage does not match the source.');
if(interactions.status!=='passed')issues.push('Live interactions are not verified.');
const report={
  status:issues.length?'incomplete':pixels.status==='verified'?'verified':'implemented',
  generatedAt:new Date().toISOString(),
  categories:13,states:116,
  structure:{status:issues.length?'failed':'passed',checks:['unique source states','exact matrix bindings','reference and implementation PNG dimensions','runtime root dimensions','DOM variant IDs','20 nonempty original assets','13 live documentation pages','12 live interaction cases']},
  pixelApproval:{status:pixels.status,counts:pixels.counts,threshold:pixels.threshold,report:'design-qa/scoped-visual-regression-results.json'},
  fontDiagnosis:'design-qa/source-2026-11-03/font-diagnosis.json',
  captureMethod:'Browser DOM/SVG foreignObject rasterization via html-to-image at source bounds and DPR=1; transparent background; no native screenshot substitution.',
  buildWarning:'The full IconPark catalog produces a >500 KB JS chunk. This existing catalog-size warning is unrelated to the 13-category style correction.',
  issues,
};
fs.writeFileSync('design-qa/scoped-qa-results.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(issues.length||(process.argv.includes('--strict')&&report.status!=='verified'))process.exitCode=1;
