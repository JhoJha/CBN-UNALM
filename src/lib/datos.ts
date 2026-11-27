import { getCollection } from 'astro:content';
import sitio from '../data/sitio.json';

// Datos compartidos por todas las plantillas: lo que se carga en los JSON aparece en las cuatro.
export async function cargarDatos() {
  const hoy = new Date().toISOString().slice(0, 10);
  const proyectos = (await getCollection('emprendimientos')).map(e => e.data).filter(e => e.visible).sort((a, b) => a.nombre.localeCompare(b.nombre));
  // Oculta eventos cuya fecha ya pasó (los que no tienen fecha siempre se muestran)
  const eventos = (await getCollection('eventos')).map(e => e.data)
    .filter(e => !e.fecha || e.fecha >= hoy)
    .sort((a, b) => Number(b.destacado) - Number(a.destacado) || (a.fecha ?? '9999').localeCompare(b.fecha ?? '9999'));
  const logros = (await getCollection('logros')).map(e => e.data).sort((a, b) => a.orden - b.orden);
  const areas = (await getCollection('areas')).map(e => e.data).sort((a, b) => a.orden - b.orden);
  return { sitio, proyectos, eventos, logros, areas };
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** Día y mes para las tarjetas de agenda; si no hay fecha ISO, devuelve null y se usa fechaTexto. */
export function diaMes(fecha?: string | null) {
  if (!fecha) return null;
  const [, m, d] = fecha.split('-').map(Number);
  return { dia: d, mes: MESES[m - 1] };
}

export const redesDe = (s: typeof sitio) =>
  ([['Instagram', s.instagram], ['Facebook', s.facebook], ['TikTok', s.tiktok], ['LinkedIn', s.linkedin]] as const).filter(r => r[1]);
