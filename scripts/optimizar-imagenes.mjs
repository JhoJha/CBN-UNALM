// Crea versiones WebP livianas de las fotos para que la web cargue rápido en el celular.
// Corre solo antes de cada «npm run build» (prebuild). Solo rehace una versión si la foto
// original es más nueva, así que se puede correr cuantas veces se quiera.
//
// - Fotos del equipo (se ven a 100 px): una copia de 200 px.
// - Resto de fotos: copias de 480 y 800 px (tarjetas y celular) y otra a tamaño completo, todas en WebP.
// La lista de versiones queda en src/data/imagenes.json; las plantillas la usan para el srcset.
// Si una foto no está en la lista, la web sigue mostrando el original: nunca se rompe.
import { readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const PUBLICO = 'public';
const CARPETAS = {
  'images/equipo': [200],
  'images/eventos': [480, 800, 'completa'],
  'images/investigacion': [480, 800, 'completa'],
  'images/logros': [480, 800, 'completa'],
  'images/nosotros': [480, 800, 'completa'],
  'images/proyectos': [480, 800, 'completa'],
};
const ES_FOTO = /\.(jpe?g|png)$/i;

const lista = {};
let hechas = 0;
for (const [carpeta, anchos] of Object.entries(CARPETAS)) {
  const dir = join(PUBLICO, carpeta);
  if (!existsSync(dir)) continue;
  for (const archivo of readdirSync(dir)) {
    if (!ES_FOTO.test(archivo)) continue;
    const origen = join(dir, archivo);
    const base = basename(archivo, extname(archivo));
    const { width } = await sharp(origen).metadata();
    const mtime = statSync(origen).mtimeMs;
    const versiones = [];
    for (const a of anchos) {
      const ancho = a === 'completa' ? width : Math.min(a, width);
      if (a !== 'completa' && a >= width) continue; // no agrandar fotos chicas
      const nombre = a === 'completa' ? `${base}.webp` : `${base}-${a}.webp`;
      const destino = join(dir, nombre);
      if (!existsSync(destino) || statSync(destino).mtimeMs < mtime) {
        await sharp(origen).resize({ width: ancho, withoutEnlargement: true }).webp({ quality: 78 }).toFile(destino);
        hechas++;
      }
      versiones.push([`/${carpeta}/${nombre}`, ancho]);
    }
    if (versiones.length) lista[`/${carpeta}/${archivo}`] = { ancho: width, versiones };
  }
}
// Una línea por foto, para que los cambios se lean fácil en git
const lineas = Object.entries(lista).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
writeFileSync('src/data/imagenes.json', `{\n${lineas.join(',\n')}\n}\n`);
console.log(`Imágenes: ${Object.keys(lista).length} con versión liviana (${hechas} generadas ahora).`);
