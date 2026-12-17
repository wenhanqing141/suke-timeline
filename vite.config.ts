import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export default defineConfig({
  // Keep production assets relative so dist/index.html also works when opened directly.
  base: './',
  server: {
    // Bind to the local host so localhost works without exposing the dev server.
    host: '127.0.0.1',
  },
  preview: {
    host: '127.0.0.1',
  },
  plugins: [vue(), vueJsx(), {
    name: 'local-design-qa-capture',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__design-qa/capture', async (req, res) => {
        if (req.method !== 'POST' || (req.headers.origin && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(req.headers.origin))) { res.statusCode = 403; res.end(); return; }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(Buffer.from(chunk));
          const body = JSON.parse(Buffer.concat(chunks).toString());
          if (!Array.isArray(body.captures) || body.captures.some((c: {id:string;png:string}) => !/^\d+-\d+$/.test(c.id) || !c.png.startsWith('data:image/png;base64,'))) throw new Error('invalid capture');
          const dir=path.resolve('design-qa/implementation/scoped');
          await mkdir(dir,{recursive:true});
          for(const capture of body.captures) {
            await writeFile(path.join(dir,`${capture.id}.png`),Buffer.from(capture.png.split(',')[1],'base64'));
            await writeFile(path.join(dir,`${capture.id}.json`),JSON.stringify(capture.dom,null,2));
          }
          res.setHeader('Content-Type','application/json');res.end(JSON.stringify({saved:body.captures.length}));
        } catch(error) { res.statusCode=400;res.end(String(error)); }
      });
    },
  }],
});
