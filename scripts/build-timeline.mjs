// Build the workbench for GitHub Pages or as a self-contained offline file.
import { build } from 'vite';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { readFileSync, existsSync } from 'node:fs';
import { copyFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const entry = path.resolve('src/offline-workbench.js');
const source = path.resolve('public/figma-assets/workbench');
const pages = process.argv.includes('--pages');
const destination = pages ? 'docs/figma-assets/workbench' : '交付';
await mkdir(destination, { recursive: true });
const mime = { '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.png': 'image/png', '.gif': 'image/gif' };
const files = {};
for (const name of await readdir(source)) {
  const type = mime[path.extname(name)];
  if (!type) continue;
  if (pages) await copyFile(path.join(source, name), path.join(destination, name));
  else files[name] = [type, readFileSync(path.join(source, name)).toString('base64')];
}

const offline = {
  name: 'workbench-review',
  enforce: 'pre',
  resolveId(id) {
    if (id === entry) return entry;
  },
  load(id) {
    if (id !== entry) return;
    return `
      import { createApp, h } from 'vue';
      import 'element-plus/dist/index.css';
      import './styles.css';
      import './vue-migration.css';
      import { suKeCssVars } from './tokens';
      import { SuKeDesignSystemProvider } from './design-system/provider';
      import { WorkbenchPreview } from './templates/workbench/WorkbenchPreview';
      for (const [key,value] of Object.entries(suKeCssVars)) {
        document.documentElement.style.setProperty(key, String(value));
      }
      createApp({render: () => h(SuKeDesignSystemProvider, {class:'suke-shell-standalone'},
        {default: () => h(WorkbenchPreview, {standalone:true})})}).mount('#app');
    `;
  },
  transform(code, id) {
    if (pages || !id.endsWith('/templates/workbench/workbenchData.ts')) return;
    const next = code.replace(
      /^export const asset = .*;$/m,
      'export const asset = (file:string) => globalThis.workbenchMedia[file];',
    );
    if (next === code) throw Error('Cannot find workbench media resolver');
    return next;
  },
};
const result = await build({
  configFile: false,
  base: './',
  publicDir: false,
  plugins: [offline, vueJsx()],
  logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"production"' },
  build: { write: false, cssCodeSplit: false, minify: true, lib: { entry, name: 'Workbench', formats: ['iife'] } },
});
const outputs = (Array.isArray(result) ? result[0] : result).output;
const css = outputs
  .filter((f) => f.fileName.endsWith('.css'))
  .map((f) => f.source)
  .join('\n');
const js = outputs
  .filter((f) => f.type === 'chunk')
  .map((f) => f.code)
  .join('\n');
if (!css || !js) throw Error('Missing workbench output');
// Shared controls use static URLs, separate from the dynamically chosen course assets.
const sharedImages = new Set();
const inline = (text) =>
  text.replace(/\/figma-(?:assets|tabs)\/[\w.\-\/]+\.(?:svg|png)/g, (url) => {
    const file = path.resolve('public' + url);
    if (!existsSync(file)) return url;
    if (url.endsWith('.png')) {
      if (!pages) return url;
      sharedImages.add(url);
      return '.' + url;
    }
    return 'data:image/svg+xml;base64,' + readFileSync(file).toString('base64');
  });
const offlineMedia = pages ? '' : `<script>
globalThis.workbenchMedia = {};
for (const [name,[type,data]] of Object.entries(${JSON.stringify(files)})) {
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
  globalThis.workbenchMedia[name] = URL.createObjectURL(new Blob([bytes], {type})) + '#/' + name;
}
</script>`;
const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>速课 2.0 · 时间轴与素材编辑</title>
<link rel="icon" href="data:,">
<style>${inline(css)}
html,body,#app,.suke-shell-standalone { width:100%;height:100%;min-width:0;margin:0;overflow:hidden }
</style></head><body><div id="app"></div>
${offlineMedia}
<script>${inline(js).replace(/<\/script/gi, '<\\/script')}</script>
</body></html>`;
if (pages) {
  for (const url of sharedImages) {
    await mkdir(path.dirname('docs' + url), { recursive: true });
    await copyFile('public' + url, 'docs' + url);
  }
  await writeFile('docs/.nojekyll', '');
}
const filename = pages ? 'docs/index.html' : '交付/速课2.0-时间轴设计.html';
await writeFile(filename, html);
console.log(filename, (Buffer.byteLength(html) / 1024 ** 2).toFixed(1), 'MB');
