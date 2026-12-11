import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Los archivos que empiezan con "_" (plantillas) se ignoran.
const col = (dir: string) =>
  defineCollection({ loader: glob({ pattern: '[^_]*.md', base: `./src/content/es/${dir}` }) });

export const collections = {
  personal: col('personal'),
  noticias: col('noticias'),
  eventos: col('eventos'),
  convocatorias: col('convocatorias'),
  proyectos: col('proyectos'),
  divulgacion: col('divulgacion'),
  laboratorios: col('laboratorios'),
};
