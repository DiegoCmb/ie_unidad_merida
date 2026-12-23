// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Dónde se publica el sitio. Se toma de variables de entorno para que funcione igual en:
//  - GitHub Pages de cualquier cuenta: el flujo .github/workflows/pages.yml pone
//    SITE_URL=https://<usuario>.github.io y BASE_PATH=/<nombre-del-repositorio>
//  - un dominio propio o Netlify: sin variables, el sitio vive en la raíz "/".
const SITE = process.env.SITE_URL || 'https://ie-unidad-merida.netlify.app';
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

// Los enlaces del sitio (y los de los YAML y Markdown) se escriben como "/personal/", "/img/…".
// Al publicar en una subcarpeta (GitHub Pages), esta integración les antepone la subcarpeta
// en el HTML y CSS ya construidos, para no tener que tocar cada enlace a mano.
function prefijarBase() {
  return {
    name: 'prefijar-base',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (BASE === '/') return;
        const pre = BASE.slice(0, -1); // "/ie_unidad_merida"
        const raiz = fileURLToPath(dir);
        const yaTiene = (p) => p === pre || p.startsWith(pre + '/');
        const fijar = (s) => s
          .replace(/\b(href|src|content|action|poster|data-src)=(["'])(\/(?!\/)[^"']*)\2/g, (m, a, q, p) => (yaTiene(p) ? m : `${a}=${q}${pre}${p}${q}`))
          .replace(/\bsrcset=(["'])([^"']*)\1/g, (m, q, v) => `srcset=${q}${v.split(',').map((c) => c.replace(/^(\s*)(\/(?!\/)\S*)/, (x, sp, p) => (yaTiene(p) ? x : sp + pre + p))).join(',')}${q}`)
          .replace(/url\((["']?)(\/(?!\/)[^)"']*)\1\)/g, (m, q, p) => (yaTiene(p) ? m : `url(${q}${pre}${p}${q})`));
        const recorrer = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const f = join(d, e.name);
            if (e.isDirectory()) await recorrer(f);
            else if (/\.(html|css)$/.test(e.name)) {
              const t = await readFile(f, 'utf8');
              const n = fijar(t);
              if (n !== t) await writeFile(f, n);
            }
          }
        };
        await recorrer(raiz);
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [prefijarBase()],
});
