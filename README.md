# Sitio web — Instituto de Ecología, Unidad Mérida (UNAM)

Código y contenido del sitio web (Astro). Este repositorio contiene solo la carpeta `03_sitio` del proyecto; la gestión, insumos originales y diseño se mantienen fuera del repositorio.

## Estructura

- `public/` — archivos estáticos (imágenes, documentos, favicon, fuentes)
- `src/content/es/` — contenido en Markdown (personal, laboratorios, divulgación, noticias, eventos, convocatorias, proyectos)
- `src/data/` — datos globales en YAML (unidad, recursos, galería)
- `src/pages/` — páginas (Astro). `src/layouts/Base.astro` — encabezado, menú y pie. `src/components/` — tarjetas, cabeceras y la nervadura de hoja (SVG). `src/styles/` — `tokens.css` (paleta y tipografía del brandbook) y `global.css`.
- `src/data/posgrados.yml`, `financiamiento.yml`, `mapa-administrativo.yml`, `fotos.yml` — contenido de esas páginas (provisional)

## Uso

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Netlify publica automáticamente desde la rama `main` (ver `netlify.toml`).

Los archivos `_plantilla.md` sirven como plantilla para crear nuevas entradas.
