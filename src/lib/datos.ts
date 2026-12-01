import { getCollection } from 'astro:content';
import sitio from '../data/sitio.json';
import listaIntegrantes from '../data/integrantes.json';

/** Grupo para integrantes que aún no tienen área asignada. */
export const SIN_AREA = 'Integrantes';

// Datos compartidos por todas las plantillas: lo que se carga en los JSON aparece en las cuatro.
export async function cargarDatos() {
  const hoy = new Date().toISOString().slice(0, 10);
  const proyectos = (await getCollection('emprendimientos')).map(e => e.data).filter(e => e.visible)
    // Primero los emprendimientos y al final las investigaciones; dentro de cada grupo, por nombre
    .sort((a, b) => Number(a.categoria === 'Investigación') - Number(b.categoria === 'Investigación') || a.nombre.localeCompare(b.nombre));
  // Oculta eventos cuya fecha ya pasó (los que no tienen fecha siempre se muestran)
  const eventos = (await getCollection('eventos')).map(e => e.data)
    .filter(e => !e.fecha || e.fecha >= hoy)
    // Los eventos de convocatoria solo se ven mientras la convocatoria está abierta
    .filter(e => !e.soloConConvocatoria || sitio.convocatoriaAbierta)
    .sort((a, b) => Number(b.destacado) - Number(a.destacado) || (a.fecha ?? '9999').localeCompare(b.fecha ?? '9999'));
  const logros = (await getCollection('logros')).map(e => e.data).sort((a, b) => a.orden - b.orden);
  const areas = (await getCollection('areas')).map(e => e.data).sort((a, b) => a.orden - b.orden);
  // Integrantes agrupados por área, en el orden de las áreas; las áreas sin integrantes no aparecen.
  const orden = areas.map(a => a.nombre);
  const lista = listaIntegrantes.integrantes.map(i => ({ ...i, area: i.area ?? SIN_AREA }));
  const nombresArea = [...new Set([...orden, ...lista.map(i => i.area)])];
  const grupos = nombresArea
    .map(nombre => ({
      nombre,
      descripcion: areas.find(a => a.nombre === nombre)?.descripcion,
      personas: lista.filter(i => i.area === nombre)
        .sort((a, b) => Number(Boolean(b.cargo)) - Number(Boolean(a.cargo)) || a.nombre.localeCompare(b.nombre)),
    }))
    .filter(g => g.personas.length > 0);
  const conArea = grupos.some(g => g.nombre !== SIN_AREA);
  const integrantes = { ejemplo: listaIntegrantes.ejemplo, total: lista.length, grupos, conArea };
  const visibilidad = calcularVisibilidad({ sitio, proyectos, eventos, logros, integrantes });
  return { sitio, proyectos, eventos, logros, areas, integrantes, ver: visibilidad.ver, ocultas: visibilidad.ocultas };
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

/** Carrera en una sola línea para las tarjetas del equipo («Ingeniería en Gestión Empresarial» → «Gestión Empresarial»). */
export const carreraCorta = (c?: string | null) => {
  if (!c) return c;
  const cortas: Record<string, string> = {
    'Ingeniería en Gestión Empresarial': 'Gestión Empresarial',
    'Ingeniería Estadística e Informática': 'Estadística e Informática',
    'Meteorología y Gestión de Riesgos Climáticos': 'Meteorología',
  };
  return cortas[c] ?? c.replace(/^Ingeniería /, 'Ing. ');
};

/** Iniciales para el círculo de quien aún no tiene foto: primer nombre y primer apellido. */
export const iniciales = (nombre: string) => {
  const p = nombre.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase();
};

export type Seccion = 'nosotros' | 'equipo' | 'proyectos' | 'agenda' | 'logros' | 'revista' | 'conectaRural' | 'aliados' | 'contacto';
const NOMBRES: Record<Seccion, string> = { nosotros: 'Nosotros', equipo: 'Equipo', proyectos: 'Proyectos', agenda: 'Agenda', logros: 'Logros', revista: 'Revista', conectaRural: 'Conecta Rural', aliados: 'Aliados', contacto: 'Contacto' };

/**
 * J2: decide qué secciones se muestran. Una sección se oculta si su interruptor
 * en sitio.json (secciones) está en false, o si no tiene contenido aprobado.
 * Nunca se publica una sección vacía.
 */
function calcularVisibilidad(d: { sitio: any; proyectos: any[]; eventos: any[]; logros: any[]; integrantes: { total: number } }) {
  const s = d.sitio;
  const interruptor: Record<string, boolean> = s.secciones ?? {};
  const contenido: Record<Seccion, [boolean, string]> = {
    nosotros: [Boolean(s.nosotrosTexto || s.mision || s.vision), 'sin texto de Nosotros'],
    equipo: [(s.equipo?.length ?? 0) + d.integrantes.total > 0, 'sin directiva ni integrantes'],
    proyectos: [d.proyectos.length > 0, 'sin proyectos visibles'],
    agenda: [d.eventos.length > 0, 'sin eventos próximos'],
    logros: [d.logros.length > 0, 'sin logros'],
    revista: [true, ''],
    conectaRural: [Boolean(s.conectaRural?.texto), 'sin texto aprobado por la directiva'],
    aliados: [(s.aliados?.length ?? 0) > 0, 'sin aliados confirmados'],
    contacto: [Boolean(s.correo || s.instagram || s.facebook || s.tiktok || s.linkedin), 'sin correo ni redes'],
  };
  const ver = {} as Record<Seccion, boolean>;
  const ocultas: { seccion: string; motivo: string }[] = [];
  for (const k of Object.keys(contenido) as Seccion[]) {
    const [hay, motivo] = contenido[k];
    if (interruptor[k] === false) { ver[k] = false; ocultas.push({ seccion: NOMBRES[k], motivo: 'apagada en sitio.json' }); }
    else if (!hay) { ver[k] = false; ocultas.push({ seccion: NOMBRES[k], motivo }); }
    else ver[k] = true;
  }
  return { ver, ocultas };
}

/** Quita del menú los enlaces a secciones ocultas. Cada enlace es [href, texto, sección]. */
export const enlacesVisibles = (links: [string, string, Seccion][], ver: Record<Seccion, boolean>) =>
  links.filter(([, , k]) => ver[k]).map(([h, t]) => [h, t] as [string, string]);

/** «3 de diciembre» si hay fecha; si no, el texto libre del evento. */
export const fechaCorta = (e: { fecha?: string | null; fechaTexto?: string }) => {
  const f = diaMes(e.fecha);
  return f ? `${f.dia} de ${f.mes}` : e.fechaTexto;
};
