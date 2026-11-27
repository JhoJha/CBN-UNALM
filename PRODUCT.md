# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal: aliados y docentes.** Empresas, comunidades, instituciones, profesores y jurados que evalúan si el Círculo de Investigación en Bionegocios (CBN) de la UNALM es un semillero serio con el que vale la pena trabajar. Llegan por un enlace, un QR o la presentación del aniversario, a menudo desde el celular.
- **Secundario: estudiantes de la UNALM** de cualquier carrera que quieren conocer el semillero y unirse a la convocatoria.

## Product Purpose

Web institucional del CBN UNALM. Muestra quiénes son, qué investigan y emprenden, y qué han logrado. Para el visitante principal el éxito tiene dos pasos: primero confía en el CBN (proyectos, logros, directiva reales) y después encuentra un camino claro para contactarlo o aliarse, por ejemplo vía Conecta Rural.

## Positioning

Semillero estudiantil de la Universidad Nacional Agraria La Molina que une investigación, gestión y mercado alrededor de los bionegocios: recursos biológicos convertidos en oportunidades con valor económico, social y ambiental. Su diferencia: vínculo directo con comunidades rurales (Conecta Rural) y con el campus agrario.

## Operating Context

- Se presenta en vivo el 3/12/2026 en el aniversario del CBN (BioTinkuy, auditorio de la Facultad de Economía y Planificación), con QR impreso.
- El contenido lo entrega un equipo de 5 personas por sección (institucional, proyectos, logros/eventos, Conecta Rural/contacto) y lo carga una sola persona.
- Lo institucional (misión, visión, directiva, cifras) lo aprueba la directiva del CBN.

## Capabilities and Constraints

- Astro 100 % estático, publicado en Cloudflare Pages (`cbn-unalm.jhonvillegas.dev` mientras dura el desarrollo; luego dominio de la UNALM con la OTIC). Contenido en `src/data/sitio.json` y colecciones JSON en `src/content/`. Sin Keystatic ni servidor.
- Secciones: Inicio, Nosotros (misión, visión, quiénes somos), Equipo (directiva e integrantes), Proyectos, Logros y eventos, Revista (solo aviso «Próximamente»), Conecta Rural (solo el modelo, marcado «propuesta»), Contacto.
- Si una sección no tiene contenido aprobado, se oculta; nunca se publica vacía.
- Dominio institucional de la UNALM: pendiente, después del 3/12.

## Brand Commitments

- Manual de marca CBN 2026-II (vinculante). Colores: Verde Oliva Profundo #304110, Verde Hoja #98C061, Blanco Hueso #EFF1E7, Menta #D0E3B8, Musgo #809700. Fuentes: League Spartan (títulos), Baloo Tambi (botones), Garet (texto; licencia web sin confirmar).
- Logo en `public/logo.jpg`.
- Voz: español, claro y corto. Mejor tres líneas buenas que una página que nadie lee.

## Evidence on Hand

- Emprendimientos, eventos, logros y áreas en `src/content/` (datos de un ciclo anterior, por actualizar).
- `src/data/sitio.json` está desactualizado: cargos (la presidenta actual es Camila Churampi) y cifras no están confirmados.
- Fotos formales de integrantes (~30) en el Drive del equipo, aún no cargadas.
- No hay misión, visión, directiva ni cifras aprobadas todavía: no se inventan ni se rellenan con datos plausibles.
- Sin datos personales (DNI, celulares) en la web.

## Product Principles

1. Credibilidad antes que adorno: lo que se muestra es real y aprobado.
2. Empezar con poco y agregar después; nada vacío a la vista.
3. Del «confío» al «escribo»: cada sección acerca al contacto o la alianza.
4. Se tiene que ver bien en un celular, de pie, en un auditorio.
