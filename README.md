# CBN UNALM

Web del Semillero de Investigación en Bionegocios (UNALM).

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

## Ocultar secciones

- Cada sección se oculta sola si no tiene contenido (por ejemplo, Conecta Rural sin `conectaRural.texto` aprobado).
- Para ocultarla a mano aunque tenga contenido: en `src/data/sitio.json`, `secciones`, poner su interruptor en `false` (`nosotros`, `equipo`, `proyectos`, `agenda`, `logros`, `revista`, `conectaRural`, `aliados`, `contacto`).
- El menú, el carrusel y los botones dejan de enlazar a las secciones ocultas.
- En local (`npm run dev`) un aviso abajo a la izquierda dice qué secciones están ocultas y por qué; no aparece en la web publicada.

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
