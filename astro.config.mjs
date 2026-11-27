import { defineConfig } from 'astro/config';

// Sitio 100 % estático, publicado en Cloudflare Pages.
// Dominio temporal de desarrollo; pasará al dominio de la UNALM cuando la OTIC lo apruebe.
export default defineConfig({
  site: 'https://cbn-unalm.jhonvillegas.dev',
  output: 'static',
});
