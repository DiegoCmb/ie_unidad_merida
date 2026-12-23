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

## Publicación (GitHub Pages)

El sitio se publica con **GitHub Pages**. Cada cambio que llega a la rama `main` lo construye y lo publica el flujo `.github/workflows/pages.yml`, que tarda 1 o 2 minutos. La dirección queda así:

    https://<usuario-o-organización>.github.io/<nombre-del-repositorio>/

Los enlaces se escriben siempre desde la raíz (`/personal/`, `/img/…`), también en los YAML y en el Markdown. Al construir, `astro.config.mjs` les antepone la subcarpeta del repositorio, así que no hay que cambiarlos a mano.

- **Dominio propio:** en *Settings → Pages* pon el dominio. Luego, en el flujo, cambia `BASE_PATH` a `/` y `SITE_URL` al dominio.
- **Otros servicios (Netlify u otro):** también funciona, sin variables de entorno. `netlify.toml` se conserva por si acaso.

## Entrega a una nueva persona administradora

1. **Pasar el repositorio.** Hay tres caminos:
   - **Recomendado:** mover el repositorio a una organización de GitHub de la Unidad, que es gratuita (*Settings → Transfer*). Después basta con agregar o quitar personas en la organización.
   - **Transferirlo** a la cuenta de la persona nueva (*Settings → Transfer*). Conserva el historial y GitHub redirige el enlace anterior.
   - **Copiarlo** con un fork o con *Use this template*. Funciona, pero quedan dos copias separadas.
2. **Activar la publicación** en la cuenta nueva: *Settings → Pages → Build and deployment → Source: GitHub Actions*. Luego, en *Actions*, ejecutar "Publicar sitio" una vez o hacer cualquier cambio en `main`.
3. **Tener en cuenta la visibilidad.** En el plan gratuito de GitHub, Pages solo funciona con repositorios **públicos**. Un repositorio privado necesita GitHub Pro, Team o Enterprise.
4. **Mover el dominio, si hay uno:** cambiarlo en *Settings → Pages* y en el DNS. Conviene que el dominio esté a nombre de la Unidad, no de una persona.
5. **Saber qué no necesita nada:** no hay claves, contraseñas ni servicios externos que transferir. Todo el contenido está en este repositorio.

## Editar contenido

- **Personal:** `src/content/es/personal/*.md`.
- **Destacados de la portada:** `src/data/destacados.yml`.
- **Proyectos:** `src/content/es/proyectos/*.md`.
- **Noticias:** copiar `src/content/es/noticias/_plantilla.md`.
- **Datos de la Unidad, cifras y protocolos:** `src/data/la-unidad.yml`.
- **Proveedores:** `src/data/proveedores.yml`.

Los cambios se pueden hacer desde la web de GitHub (botón del lápiz). Al guardar en `main`, el sitio se vuelve a publicar solo.

Los archivos `_plantilla.md` sirven como plantilla para crear nuevas entradas.
