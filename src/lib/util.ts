import fs from 'node:fs';
import path from 'node:path';
import { load as cargarYaml } from 'js-yaml';
import { getCollection } from 'astro:content';

export function leerYaml(nombre: string): any {
  const ruta = path.join(process.cwd(), 'src/data', nombre);
  return cargarYaml(fs.readFileSync(ruta, 'utf8'));
}

/** ¿Existe el archivo dentro de public/? */
export function existeEnPublic(ruta?: string): boolean {
  if (!ruta) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', ruta.replace(/^\//, '')));
}

const fmt = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Merida' });
const fmtUTC = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function fecha(d: unknown): string {
  const f = aFecha(d);
  if (!f) return '';
  // Fechas sin hora (AAAA-MM-DD) llegan como medianoche UTC: no las corras de día
  const soloFecha = f.getUTCHours() === 0 && f.getUTCMinutes() === 0 && f.getUTCSeconds() === 0;
  return (soloFecha ? fmtUTC : fmt).format(f);
}
export function aFecha(d: unknown): Date | null {
  if (!d) return null;
  const f = d instanceof Date ? d : new Date(String(d));
  return isNaN(f.getTime()) ? null : f;
}

/** Texto plano a partir de Markdown, recortado en palabra completa. */
export function resumir(md: string | undefined, max = 160): string {
  if (!md) return '';
  const plano = md
    .split(/\n#+ /)[0]
    .replace(/[*_`#>\[\]]/g, '')
    .replace(/\(https?:[^)]+\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plano.length <= max) return plano;
  const corte = plano.slice(0, max - 1);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
}

export async function personalActivo() {
  const todos = await getCollection('personal');
  return todos
    .filter((p) => p.data.activo !== false && p.data.nombre)
    .sort((a, b) => (a.data.orden ?? 99) - (b.data.orden ?? 99) || a.data.nombre.localeCompare(b.data.nombre));
}

export function puesto(d: any): string {
  if (d.nombramiento) return d.nombramiento.replace(/"/g, '');
  const cat: Record<string, string> = {
    investigacion: 'Investigación',
    'tecnico-academico': 'Técnico académico',
    posdoc: 'Posdoctorado',
    administrativo: 'Administración',
  };
  return cat[d.categoria] ?? '';
}

export const vacio = (v: unknown) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);

export const TIPOS_DIVULGACION: Record<string, string> = {
  libro: 'Libro', catalogo: 'Catálogo', articulo: 'Artículo', 'nota-en-medios': 'Nota en medios',
  'sitio-web': 'Sitio web', video: 'Video', podcast: 'Podcast', taller: 'Taller',
  infografia: 'Infografía', 'ciencia-ciudadana': 'Ciencia ciudadana',
};
export const PUBLICOS: Record<string, string> = {
  general: 'Público general', infantil: 'Infantil', escolar: 'Escolar', 'tomadores-de-decision': 'Tomadores de decisión',
};

const hoy = () => new Date();

export async function noticiasOrdenadas() {
  const n = (await getCollection('noticias')).filter((x) => x.data.titulo);
  return n.sort((a, b) => (aFecha(b.data.fecha)?.getTime() ?? 0) - (aFecha(a.data.fecha)?.getTime() ?? 0));
}

export async function eventosSeparados() {
  const e = (await getCollection('eventos')).filter((x) => x.data.titulo);
  const fin = (x: any) => aFecha(x.data.fecha_fin) ?? aFecha(x.data.fecha_inicio);
  const proximos = e.filter((x) => (fin(x)?.getTime() ?? 0) >= hoy().getTime())
    .sort((a, b) => (aFecha(a.data.fecha_inicio)?.getTime() ?? 0) - (aFecha(b.data.fecha_inicio)?.getTime() ?? 0));
  const pasados = e.filter((x) => !proximos.includes(x))
    .sort((a, b) => (aFecha(b.data.fecha_inicio)?.getTime() ?? 0) - (aFecha(a.data.fecha_inicio)?.getTime() ?? 0));
  return { proximos, pasados };
}

export async function convocatoriasSeparadas() {
  const c = (await getCollection('convocatorias')).filter((x) => x.data.titulo);
  const abierta = (x: any) => { const f = aFecha(x.data.fecha_cierre); return !f || f.getTime() + 864e5 > hoy().getTime(); };
  const orden = (a: any, b: any) => (aFecha(a.data.fecha_cierre)?.getTime() ?? 0) - (aFecha(b.data.fecha_cierre)?.getTime() ?? 0);
  return { abiertas: c.filter(abierta).sort(orden), cerradas: c.filter((x) => !abierta(x)).sort(orden).reverse() };
}

export async function divulgacionOrdenada() {
  const d = (await getCollection('divulgacion')).filter((x) => x.data.titulo);
  return d.sort((a, b) => (aFecha(b.data.fecha)?.getTime() ?? 0) - (aFecha(a.data.fecha)?.getTime() ?? 0));
}

/** Convierte una lista de autores (slugs o nombres) en {nombre, href?}. */
export async function autores(lista: string[] = []) {
  const personas = await getCollection('personal');
  return lista.map((a) => {
    const p = personas.find((x) => x.id === a);
    return p ? { nombre: p.data.nombre, href: `/personal/${p.id}/` } : { nombre: a };
  });
}

/** Avisos breves vigentes de la portada (src/data/avisos.yml), del más próximo al más lejano. */
export function avisosVigentes(): any[] {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const iso = (d: any) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10));
  return ((leerYaml('avisos.yml')?.avisos) ?? [])
    .filter((a: any) => a?.titulo && a?.fecha)
    .map((a: any) => ({ ...a, f: iso(a.fecha), h: iso(a.hasta || a.fecha) }))
    .filter((a: any) => new Date(a.h + 'T23:59:59') >= hoy)
    .sort((a: any, b: any) => a.f.localeCompare(b.f));
}
