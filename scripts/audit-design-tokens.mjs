import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(path.join(process.cwd(),'package.json'));
const {parse}=require('@babel/parser');
const postcss=require('postcss');
const componentFiles=['src/components','src/layouts','src/templates/home'].flatMap(dir=>fs.readdirSync(dir).filter(name=>name.endsWith('.tsx')).map(name=>`${dir}/${name}`));
const components=[];
const walk=(n,fn)=>{if(!n||typeof n!=='object')return;if(n.type)fn(n);for(const [k,v]of Object.entries(n)){if(['loc','start','end','extra'].includes(k))continue;if(Array.isArray(v))v.forEach(x=>walk(x,fn));else if(v&&typeof v==='object')walk(v,fn);}};
const classRx=/\b(?:spec-[a-z][a-z0-9_-]*|suke-app-shell[a-z0-9_-]*|suke-home[a-z0-9_-]*|radio-option-group-preview)\b/g;
for(const file of componentFiles){const source=fs.readFileSync(file,'utf8');const ast=parse(source,{sourceType:'module',plugins:['typescript','jsx']});for(const e of ast.program.body){if(e.type!=='ExportNamedDeclaration'||e.declaration?.type!=='VariableDeclaration')continue;for(const d of e.declaration.declarations){if(!d.id.name?.startsWith('Spec')&&!['SuKeAppShell','SuKeHomeTemplate'].includes(d.id.name))continue;const c={name:d.id.name,file,line:d.loc.start.line,classes:[...new Set(source.slice(d.start,d.end).match(classRx)||[])],children:[],tokenReferences:[...new Set(source.slice(d.start,d.end).match(/suKeTokens(?:\.[a-zA-Z0-9_]+)+/g)||[])],literalJsxSizes:[],defaultVisualNumbers:[],directCss:[]};walk(d,n=>{if(n.type==='ConditionalExpression'&&/props\.(?:size|width|height)|(?:size|width|height)\.value/.test(source.slice(n.start,n.end))){for(const branch of [n.consequent,n.alternate])if(branch.type==='NumericLiteral')c.defaultVisualNumbers.push({value:branch.value,line:branch.loc.start.line,expression:source.slice(n.start,n.end)});}if(n.type==='JSXOpeningElement'&&n.name.type==='JSXIdentifier'&&n.name.name.startsWith('Spec')&&n.name.name!==c.name)c.children.push(n.name.name);if(n.type==='JSXAttribute'&&['size','strokeWidth','width','height'].includes(n.name.name)){const v=n.value?.expression;if(v?.type==='NumericLiteral')c.literalJsxSizes.push({attribute:n.name.name,value:v.value,line:n.loc.start.line});}});c.children=[...new Set(c.children)];components.push(c);}}}
// Preserve var() fallbacks separately: a literal fallback is not an unconditionally hardcoded value.
function stripFunctions(s,names){let out='';for(let i=0;i<s.length;){const match=/^([\w-]+)\(/.exec(s.slice(i));if(match&&names.includes(match[1])){let depth=1,j=i+match[0].length,quote='';for(;j<s.length&&depth;j++){const ch=s[j];if(quote){if(ch===quote&&s[j-1]!=='\\')quote='';}else if(ch==='"'||ch==="'")quote=ch;else if(ch==='(')depth++;else if(ch===')')depth--;}out+=' ';i=j;}else out+=s[i++];}return out;}
const cssFiles=['src/styles.css','src/docs/docs-layout.css','src/docs/overview.css','src/docs/design-variables.css','src/vue-migration.css','src/layouts/app-shell.css','src/templates/home/home.css'];
const inlineVisualLiterals=[];
const visualProperties=new Set(['color','background','backgroundColor','borderColor','width','height','minWidth','minHeight','maxWidth','maxHeight','fontSize','fontWeight','lineHeight','padding','margin','gap','borderRadius','boxShadow','opacity']);
for(const file of componentFiles){
 const source=fs.readFileSync(file,'utf8');
 const ast=parse(source,{sourceType:'module',plugins:['typescript','jsx']});
 walk(ast,node=>{
  if(node.type!=='JSXAttribute'||node.name.name!=='style')return;
  walk(node.value,property=>{
   if(property.type!=='ObjectProperty')return;
   const name=property.key.name??property.key.value;
   if(!visualProperties.has(name))return;
   const value=property.value;
   const isLiteralNumber=value.type==='NumericLiteral'&&value.value!==0;
   const isVisualString=value.type==='StringLiteral'&&/(#[0-9a-f]{3,8}\b|rgba?\(|-?\d*\.?\d+(px|rem|em)\b)/i.test(value.value)&&!value.value.includes('var(');
   if(isLiteralNumber||isVisualString)inlineVisualLiterals.push({file,line:property.loc.start.line,property:name,value:value.value});
  });
 });
}
const cssDeclarations=[],references=[],definitions=[];
const colorRx=/#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\([^)]*\)|\b(?:white|black|red|blue|gray|grey|orange|yellow|green|purple)\b/gi;
const dimRx=/(?<![\w-])(-?(?:\d*\.)?\d+)(px|rem|em|pt)\b/g;
for(const file of cssFiles){const root=postcss.parse(fs.readFileSync(file,'utf8'),{from:file});root.walkDecls(d=>{let rule=d.parent;while(rule&&rule.type!=='rule')rule=rule.parent;const selector=rule?.selector??'';const isComponent= /\.spec-|\.radio-option-group-preview|\.suke-app-shell|\.suke-home/.test(selector)&&!/(?:\.ant-|\.preview-panel|\.docs-|\.scoped-|\.button-variant|\.input-variant)/.test(selector);const row={file,line:d.source.start.line,selector,property:d.prop,value:d.value,isComponent};if(d.prop.startsWith('--'))definitions.push({...row,name:d.prop});for(const m of d.value.matchAll(/var\(\s*(--[\w-]+)/g))references.push({...row,name:m[1],hasFallback:new RegExp('var\\(\\s*'+m[1]+'\\s*,').test(d.value)});
const remaining=stripFunctions(d.value,['var','url']);const colors=[...remaining.matchAll(colorRx)].map(m=>m[0]);const dimensions=[...remaining.matchAll(dimRx)].filter(m=>Number(m[1])!==0).map(m=>m[0]);const typographicWeight=(['font-weight','font'].includes(d.prop)?remaining.match(/\b[1-9]00\b/g):null)||[];const opacity=d.prop==='opacity'&&!['0','1'].includes(remaining.trim())&&/\d/.test(remaining)?remaining.trim():null;const motion=/animation|transition/.test(d.prop)&&/\b\d*\.?\d+m?s\b/.test(remaining);if(colors.length||dimensions.length||typographicWeight.length||opacity||motion){const functionalColor=selector.includes('spec-color-')&&(d.prop.startsWith('background')||d.prop==='color')&&(/gradient/.test(d.value)||/white|black/.test(d.value));const kind=colors.length?(functionalColor?'functional-color':'color'):dimensions.length?'dimension':typographicWeight.length?'font-weight':opacity?'opacity':'motion';cssDeclarations.push({...row,kind,literals:[...colors,...dimensions,...typographicWeight,...(opacity?[opacity]:[])]});}});}
for(const c of components){c.directCss=cssDeclarations.filter(d=>d.isComponent&&[...d.selector.matchAll(classRx)].some(m=>c.classes.includes(m[0]))).map(d=>({file:d.file,line:d.line,selector:d.selector,property:d.property,value:d.value,kind:d.kind}));}
const tokenFiles=['src/tokens.ts','src/design-system/scopedTokens.ts','src/design-system/componentTokens.ts','src/design-system/figmaTokens.ts','src/layouts/appShellTokens.ts','src/templates/home/homeTokens.ts'];
for(const file of tokenFiles){const s=fs.readFileSync(file,'utf8');for(const m of s.matchAll(/['"](--[\w-]+)['"]\s*:/g))definitions.push({file,line:s.slice(0,m.index).split('\n').length,name:m[1]});}
const raw=JSON.parse(fs.readFileSync('src/design-system/figmaVariables.full.json','utf8'));for(const r of raw.records){const name=r.codeSyntax?.match(/^var\((--[\w-]+)\)$/)?.[1];if(name)definitions.push({file:'src/design-system/figmaVariables.full.json',name});}
const allDefined=new Set(definitions.map(d=>d.name));
const dynamicVars=['--spec-progress','--spec-color','--checker','--hue-position','--alpha-position','--course-progress'];
const unresolved=references.filter(r=>r.isComponent&&!allDefined.has(r.name)&&!dynamicVars.includes(r.name));
const summary={publicComponents:components.length,componentVarReferences:references.filter(r=>r.isComponent).length,componentCssLiteralDeclarations:cssDeclarations.filter(d=>d.isComponent).length,literalKinds:Object.fromEntries(['color','functional-color','dimension','font-weight','opacity','motion'].map(k=>[k,cssDeclarations.filter(d=>d.isComponent&&d.kind===k).length])),componentsWithDirectCssCandidates:components.filter(c=>c.directCss.length).length,componentsWithJsxSizeLiterals:components.filter(c=>c.literalJsxSizes.length).length,undefinedComponentVariables:[...new Set(unresolved.map(r=>r.name))]};
const report={date:'2026-11-05',scope:componentFiles,summary,notes:['Scope includes public Spec components, subcomponents and SuKeAppShell, not only sidebar documentation pages.','Static source audit; declaration counts include overridden rules and shared selectors and are not runtime failure or coverage percentages.','Literal CSS values exclude values inside var() and url(). Non-zero px/rem/em/pt, raw colors, numeric weights, nontrivial opacity and motion are candidates.','Numbers used for SVG/path geometry, percentages, calculations, logic and data are not automatically defects. JSX size candidates need review.','Local token definitions are centralized values; only figmaTokens/figma* readers prove direct binding to the current Figma variable snapshot.','Components composed from children inherit child findings; zero direct candidates does not establish complete compliance.'],components,cssLiteralCandidates:cssDeclarations,undefinedReferences:unresolved};
const {createHash}=await import('node:crypto');report.snapshot=Object.fromEntries([...new Set([...componentFiles,...cssFiles,...tokenFiles,'src/design-system/figmaVariables.full.json'])].map(file=>[file,{sha256:createHash('sha256').update(fs.readFileSync(file)).digest('hex'),mtime:fs.statSync(file).mtime.toISOString()}]));
// Only these exact color-model gradients are exempt; new literal colors still fail.
const gradientAllowlist = new Set([
  '.spec-color-canvas|background|linear-gradient(to bottom,transparent,black),linear-gradient(to right,white,var(--spec-color))',
  '.spec-color-hue|background|linear-gradient(to bottom,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)',
  '.spec-color-panel.is-preview .spec-color-opacity-track::after|background|linear-gradient(to right,white,transparent)',
]);
const isFunctionalException = d => gradientAllowlist.has(`${d.selector}|${d.property}|${d.value}`);
const functionalExceptions=cssDeclarations.filter(d=>d.isComponent&&isFunctionalException(d));
const unexpectedLiterals=cssDeclarations.filter(d=>d.isComponent&&!isFunctionalException(d));
const visualJsxLiterals=components.flatMap(c=>c.literalJsxSizes.filter(item=>item.attribute!=='strokeWidth').map(item=>({component:c.name,file:c.file,...item})));
const visualDefaults=components.flatMap(c=>c.defaultVisualNumbers.map(item=>({component:c.name,file:c.file,...item})));
report.status=unexpectedLiterals.length||unresolved.length||visualJsxLiterals.length||visualDefaults.length||inlineVisualLiterals.length?'failed':'passed';
report.exceptions={functionalGradients:functionalExceptions,glyphStroke:'strokeWidth is intrinsic SVG geometry; screen-space icon sizes must still reference tokens.',structure:'0, 100%, layout ratios, z-index and color-model/interaction calculations are structural values.'};
report.failures={unexpectedLiterals,unresolved,visualJsxLiterals,visualDefaults,inlineVisualLiterals};
fs.mkdirSync('design-qa/token-migration',{recursive:true});
fs.writeFileSync('design-qa/token-migration/audit-after.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({status:report.status,...summary,unresolved:unresolved.length,visualJsxLiterals:visualJsxLiterals.length,visualDefaults:visualDefaults.length,inlineVisualLiterals:inlineVisualLiterals.length,functionalExceptions:functionalExceptions.length},null,2));
if(report.status!=='passed')process.exitCode=1;
