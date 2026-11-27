# CBN UNALM

Web del Círculo de Investigación en Bionegocios (UNALM).

- Vista de desarrollo: https://cbn-unalm.jhonvillegas.dev (temporal; pasará al dominio de la UNALM cuando la OTIC lo apruebe).
- Astro 5, 100 % estático, publicado en Cloudflare Pages (proyecto `cbn-unalm`).

## Plantillas en evaluación

La página de inicio enlaza las cuatro propuestas, que usan el mismo contenido:

- `/plantillas/facultad`: tipo Facultad (recomendada).
- `/plantillas/instituto`: tipo Instituto.
- `/plantillas/portal`: tipo Portal.
- `/plantillas/caja`: disruptiva.

## Editar contenido

- Datos generales: `src/data/sitio.json`.
- Proyectos, eventos, logros y áreas: un JSON por elemento en `src/content/`.
- Fotos: `public/images/`.

Si una sección no tiene contenido aprobado, se oculta; nunca se publica vacía.

## Local

```bash
npm install
npm run dev
```

## Publicar

```bash
npm run build
npx wrangler pages deploy dist --project-name cbn-unalm --branch <rama>
```

La rama `main` es producción; cualquier otra rama genera un enlace de vista previa.
