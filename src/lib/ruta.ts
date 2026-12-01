import imagenes from '../data/imagenes.json';

/**
 * Antepone la carpeta base del sitio a una ruta de /public.
 * En Cloudflare la base es «/»; en el portal de la UNALM será la subcarpeta
 * que indique la OTIC (p. ej. «/FEP/cbn/»), definida con BASE_PATH al compilar.
 * Deja intactos los enlaces externos, anclas, correos y datos en línea.
 *
 * A las imágenes les añade «?v=<versión>» con la fecha de compilación: así, cuando
 * se cambia una foto y se vuelve a publicar, el navegador no muestra la copia vieja
 * que tenía guardada.
 */
const VERSION = new Date().toISOString().slice(0, 16).replace(/\D/g, '');

export const ruta = <T extends string | null | undefined>(p: T): T => {
  if (!p || /^(?:[a-z]+:|#|\/\/)/i.test(p)) return p;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = base + (p.startsWith('/') ? p : '/' + p);
  const esImagen = /\.(?:jpe?g|png|webp|gif|svg|avif)$/i.test(p);
  return (esImagen ? `${url}?v=${VERSION}` : url) as T;
};

type Variantes = { ancho: number; versiones: [string, number][] };

/**
 * srcset con las versiones WebP livianas que crea scripts/optimizar-imagenes.mjs
 * (corre solo antes de cada build). El navegador elige la más chica que le sirva:
 * en el celular baja la de 800 px en vez de la foto completa.
 * Si la foto aún no tiene versiones, devuelve undefined y se usa solo el original.
 */
export const fuentes = (p?: string | null) => {
  const v = p ? (imagenes as Record<string, Variantes>)[p] : undefined;
  if (!v) return undefined;
  const lista = v.versiones.map(([u, w]) => `${ruta(u)} ${w}w`);
  if (!v.versiones.some(([, w]) => w === v.ancho)) lista.push(`${ruta(p)} ${v.ancho}w`);
  return lista.join(', ');
};
