import { defineConfig } from 'astro/config';

// Sitio 100 % estático.
// - Cloudflare Pages (pruebas): se compila tal cual, en la raíz del dominio.
// - Portal de la UNALM (OTIC): se compila con la subcarpeta que indique la OTIC, p. ej.
//     $env:BASE_PATH='/FEP/cbn'; $env:SITE_URL='https://www.lamolina.edu.pe'; npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://cbn-unalm.jhonvillegas.dev',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  output: 'static',
});
