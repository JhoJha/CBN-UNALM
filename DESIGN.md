---
name: CBN UNALM
description: Semillero de Investigación en Bionegocios de la UNALM, impreso como la cara de una caja de agroexportación.
colors:
  oliva: "#304110"
  hoja: "#98C061"
  musgo: "#809700"
  hueso: "#EFF1E7"
  menta: "#D0E3B8"
  tinta-suave: "#4d5c33"
  regla: "rgba(48,65,16,.85)"
typography:
  display:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 78px)"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  display-cierre:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 96px)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(36px, 5.2vw, 72px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  title:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
  nav:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
  boton:
    fontFamily: "Baloo Thambi 2, League Spartan, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
rounded:
  plano: "0px"
  foco: "2px"
  retrato: "12px"
  ventana: "18px"
  sello-logo: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  xl: "56px"
  gutter: "clamp(18px, 4vw, 40px)"
  seccion: "clamp(64px, 9vw, 120px)"
components:
  boton:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.oliva}"
    typography: "{typography.boton}"
    rounded: "{rounded.plano}"
    padding: "14px 22px 12px"
  boton-hover:
    backgroundColor: "{colors.oliva}"
    textColor: "{colors.hoja}"
  boton-linea:
    backgroundColor: "transparent"
    textColor: "{colors.oliva}"
    typography: "{typography.boton}"
    rounded: "{rounded.plano}"
    padding: "14px 22px 12px"
  filtro:
    backgroundColor: "transparent"
    textColor: "{colors.oliva}"
    rounded: "{rounded.plano}"
    padding: "9px 14px 7px"
  filtro-activo:
    backgroundColor: "{colors.oliva}"
    textColor: "{colors.hoja}"
  campo-rotulo:
    backgroundColor: "{colors.menta}"
    textColor: "{colors.oliva}"
    typography: "{typography.label}"
    padding: "10px 12px"
  campo-rotulo-sellado:
    backgroundColor: "{colors.hoja}"
  lote:
    backgroundColor: "{colors.hueso}"
    textColor: "{colors.oliva}"
    rounded: "{rounded.plano}"
  ventana:
    backgroundColor: "{colors.menta}"
    rounded: "{rounded.ventana}"
---

# Design System: CBN UNALM

## Overview

**Creative North Star: "La cara de la caja de agroexportación"**

El sitio es una cara de caja de cartón impresa en plano: fondo Hueso como el cartón blanqueado, dos tintas planas (Oliva para todo lo que estructura y se lee, Hoja solo para lo que se pulsa o se mueve) y Musgo donde las dos tintas se cruzan, como la sobreimpresión de una imprenta de dos colores. Cada proyecto es un lote rastreable: lleva su etiqueta con campos fijos, en el mismo orden, separados por reglas de troquel. La credibilidad viene de la regularidad del rótulo, no del adorno.

La densidad es de ficha técnica: títulos enormes en mayúsculas, texto corto, tablas con reglas finas y bordes gruesos. No hay sombras difusas ni degradados; la profundidad se resuelve con tintas planas, la cara interior Menta y las ventanas troqueladas para las fotos. El canto de cartón corrugado (la «flauta») cierra la cara superior y abre el pie.

El sistema rechaza la landing verde de ONG: foto a sangre con texto encima y filas de tres tarjetas con íconos.

**Key Characteristics:**
- Dos tintas planas sobre Hueso; Musgo solo como cruce de ambas.
- Regla de troquel de 3px en Oliva como borde estructural de todo contenedor.
- Etiqueta de lote: rótulo Menta a la izquierda, valor a la derecha, filas separadas por regla de 1.5px.
- League Spartan en mayúsculas para todo título; Baloo Thambi 2 solo en lo que se pulsa.
- Esquinas rectas por defecto; solo las ventanas de foto se redondean.
- Un único gesto firma: el lote se «sella» al pasar o enfocar.

## Colors

Paleta de imprenta a dos tintas del manual de marca CBN 2026-II, con un tercer color de sobreimpresión y dos caras de cartón.

### Primary
- **Verde Oliva Profundo** (oliva): la tinta 1. Todo el texto principal, todas las reglas de troquel, los bordes de botones y lotes, y el fondo de las placas oscuras (Revista, Contacto).

### Secondary
- **Verde Hoja** (hoja): la tinta 2, reservada a lo que se pulsa o se mueve: relleno de botón, subrayado activo de la navegación, anillo de foco, selección de texto, rótulos sellados, el correo sobre la placa Oliva y el borde de la etiqueta de convocatoria.

### Tertiary
- **Musgo** (musgo): sobreimpresión de Oliva y Hoja. Aparece solo donde las dos tintas se encuentran: el borde del lote sellado, el remate interior del filtro activo y el sello «sede» del título principal.

### Neutral
- **Blanco Hueso** (hueso): la cara blanca del cartón. Fondo de página, de lotes, de etiquetas y de tablas de pasos; texto sobre placas Oliva.
- **Menta** (menta): la cara interior. Franjas de sección alternas (Equipo, Conecta Rural), rótulos de campo, fondo de fotos por cargar, hover de filas y texto secundario sobre placa Oliva.
- **Oliva aclarada** (tinta-suave): texto secundario sobre Hueso (bajadas, descripciones, cargos, fechas secundarias), 7:1 sobre Hueso.
- **Regla fina** (regla): Oliva al 85% para las reglas de 1.5px que separan filas y campos dentro de un contenedor.

### Named Rules
**La Regla de las Dos Tintas.** Oliva estructura y se lee; Hoja solo marca lo que se pulsa o se mueve. Un texto, borde o fondo estático en Hoja es un error, salvo sobre placa Oliva, donde Hoja hace de tinta clara de acción.

**La Regla de la Sobreimpresión.** Musgo nunca es un color libre: aparece solo como resultado de Oliva y Hoja cruzándose (estado sellado, filtro activo, sello de sede). No se usa como fondo de sección ni como color de texto.

## Typography

**Display Font:** League Spartan (con system-ui, sans-serif)
**Body Font:** Figtree (con system-ui, sans-serif), sustituto provisional de Garet hasta confirmar su licencia web; al confirmarse, Garet reemplaza a Figtree en `--texto` sin cambiar tamaños ni pesos.
**Button Font:** Baloo Thambi 2 (con League Spartan, system-ui, sans-serif)

**Character:** Un rótulo de caja geométrico y pesado, en mayúsculas apretadas, sobre un texto humanista y legible. Baloo, redondeada, da a los botones el tacto de lo que se puede presionar.

Las tres fuentes se alojan en `public/fonts/` como woff2 variables con `font-display: swap`.

### Hierarchy
- **Display** (900, clamp(40px, 5.4vw, 78px), 0.96, mayúsculas): el nombre del CBN en la cara principal. Una sola vez por página.
- **Display de cierre** (900, clamp(44px, 7vw, 96px), 0.86, mayúsculas): el título de Contacto sobre la placa Oliva.
- **Headline** (800, clamp(36px, 5.2vw, 72px), 0.92, mayúsculas, `text-wrap: balance`): títulos de sección.
- **Title** (800, 26px, 1, mayúsculas): nombre de lote y títulos de bloque; en filas de tabla baja a 19 a 23px y en áreas o pasos a 20 a 22px.
- **Body** (400, 17px, 1.6): texto corrido. Bajadas a clamp(17px, 1.4vw, 19px) en tinta-suave, máximo 60ch.
- **Body pequeño** (400, 15px, 1.45 a 1.5): valores de campo, descripciones de lote y de tabla.
- **Label** (700, 12 a 13px, 0.08 a 0.1em, mayúsculas): rótulos de campo y cabeceras de tabla, siempre en League Spartan.
- **Nav** (700, 13.5px, 0.06em, mayúsculas): enlaces de la barra; 12.5px en móvil.
- **Botón** (Baloo Thambi 2, 700, 18px, 1): botones, filtros, enlaces de redes y «Este lado arriba».

### Named Rules
**La Regla del Rótulo.** Todo título va en League Spartan mayúscula con interlineado menor a 1. El texto corrido nunca va en mayúsculas.

**La Regla de Baloo.** Baloo Thambi 2 aparece solo en elementos que se pulsan. Si no es interactivo, no es Baloo.

## Layout

Una sola columna de página con contenedor de 1280px como máximo y margen lateral fluido de clamp(18px, 4vw, 40px). Las secciones respiran con clamp(64px, 9vw, 120px) arriba y clamp(56px, 8vw, 104px) abajo; la cabecera de sección (título y bajada) ocupa hasta 900px con 18px entre ambos y clamp(32px, 5vw, 56px) antes del contenido.

El ritmo de la página alterna caras: Hueso, franja Menta (Equipo), Hueso, Hueso, placa Oliva (Revista), franja Menta (Conecta Rural), placa Oliva (Contacto), Hueso. Cada cambio de cara se marca con una regla de troquel de 3px.

Las rejillas son asimétricas: la cara principal pone rótulo y etiqueta a la izquierda (1.15fr) y la ventana a la derecha (1fr); Logros 1.4fr contra 1fr; Contacto 1.3fr contra 1fr. Las colecciones usan `auto-fill` con mínimos de 290px (lotes) o 220px (personas). Separaciones habituales: 8, 12, 18, 22 y 28px.

Por debajo de 860 a 900px todo pasa a una columna; la navegación baja a una fila propia con scroll horizontal y desvanecido en el borde derecho, y los botones de la cara principal se estiran. En móvil estrecho (560px) las personas se muestran de dos en dos y las tablas apilan fecha y contenido.

La barra superior es fija (`sticky`), de 72px, y `scroll-padding-top: 88px` compensa su altura en los saltos de ancla.

## Elevation & Depth

Sistema plano. No hay sombras difusas en ningún elemento. La profundidad se construye con caras de cartón (Hueso sobre Menta sobre Oliva), reglas de troquel y la ventana troquelada, cuyo marco doble (anillo Hueso de 6px y filete Oliva de 1.5px, ambos interiores) simula el corte del cartón alrededor de la foto. Las únicas sombras del código son interiores y funcionan como tinta: el filete de la ventana, el subrayado de resaltador bajo «UNALM» en la marca y el remate Musgo de 4px del filtro activo.

### Named Rules
**La Regla del Plano.** Nada flota: ningún contenedor lleva sombra exterior. Si algo necesita destacar, cambia de cara (Menta u Oliva) o engrosa su regla.

## Shapes

Esquinas rectas por defecto: botones, lotes, etiquetas, tablas, filtros y sellos tienen radio 0. El redondeo está reservado a lo que es una ventana troquelada para foto: 18px en la ventana principal, 12px en los retratos del equipo. El logo es circular con filete Oliva de 2px. El anillo de foco lleva 2px.

Los bordes son la forma: regla de troquel de 3px (`--pliegue`) en contenedores y botones, 2px en controles secundarios (filtros, «Este lado arriba») y 1.5px en reglas internas entre filas y campos.

Dos siluetas recurrentes: el sello rotado (-4deg, borde de 3px, mayúsculas tracked a 0.12em) para estados como «Propuesta» o «Próximamente», y la flauta, el perfil del cartón corrugado dibujado con un degradado radial repetido cada 16px sobre Menta, en el borde inferior de la cara principal y el superior del pie.

## Components

### Buttons
Tactil y franco, como una tecla impresa.
- **Shape:** esquinas rectas (0), borde de troquel de 3px en Oliva.
- **Primario:** relleno Hoja, texto Oliva, Baloo 700 18px, padding 14px 22px 12px (el padding inferior menor compensa la métrica de Baloo), flecha SVG de 18px con 10px de separación.
- **Hover / Focus:** se invierte a relleno Oliva con texto Hoja en 0.25s con `--ease`; `:active` baja 1px. Foco con anillo Hoja de 3px a 3px de distancia.
- **Línea:** mismo botón con fondo transparente; en hover también se invierte a Oliva.
- **Sobre placa Oliva:** el borde pasa a Hoja y el hover invierte a Hueso con texto Oliva.
- **CTA de barra:** variante compacta, padding 11px 16px 9px, 16px.

### Chips (filtros de proyectos)
- **Style:** borde Oliva de 2px, fondo transparente, Baloo 700 15px, padding 9px 14px 7px.
- **State:** hover en Menta; activo (`aria-pressed="true"`) en Oliva con texto Hoja y remate interior Musgo de 4px abajo.

### Cards / Containers (lote)
- **Corner Style:** recta (0).
- **Background:** Hueso.
- **Shadow Strategy:** ninguna; ver Elevation & Depth.
- **Border:** troquel de 3px en Oliva; imagen 4:3 separada por regla fina.
- **Internal Padding:** 14px arriba, 16px laterales en título, texto y enlace; la etiqueta de campos queda pegada al fondo del lote.
- **Sellado (interacción firma):** al pasar, enfocar dentro o llegar por ancla (`:target`), el borde pasa a Musgo y los rótulos de campo de Menta a Hoja, en 0.3 a 0.35s.

### Etiqueta de lote
La pieza que da identidad al sistema. Lista de definiciones con borde de troquel de 3px; cada campo es una fila de dos columnas (rótulo de 112px y valor), separadas por reglas de 1.5px. Rótulo en Menta, League Spartan 700 12px, 0.08em, mayúsculas; valor en Figtree 15px. Los campos siempre van en el mismo orden (Origen, Campaña, Contenido, Contacto en la cara; Categoría, Origen, Etapa en los lotes). Sobre la placa Oliva el borde pasa a Hoja.

### Tablas con regla
Logros, eventos, áreas y «Qué hacemos» comparten forma: cabecera de tabla en Label entre una regla de troquel arriba y una fina abajo; filas separadas por regla fina, con fecha o año en League Spartan 800 de cifras tabulares a la izquierda. Una fila destacada pasa a Menta con borde de troquel completo. Las filas de «Qué hacemos» se tiñen de Menta y se abren 16px al pasar.

### Navigation
Barra Hueso fija con regla de troquel inferior. Enlaces en Nav, Oliva, sin subrayado; el activo (`aria-current`) y el hover dibujan una barra Hoja de 3px que crece de izquierda a derecha en 0.35s. Marca a la izquierda (logo circular y «CBN UNALM» con resaltador Hoja bajo «UNALM»), CTA compacto a la derecha. En móvil la navegación ocupa su propia fila con scroll horizontal que sigue a la sección activa.

### Ventana troquelada
Marco de foto con radio de 18px, troquel de 3px y doble filete interior. Mientras no hay foto, muestra el relleno «por cargar»: rayado diagonal Oliva al 8% cada 12px sobre Menta, con el rótulo en Label centrado.

### Sello
Rótulo de estado rotado -4deg, borde de 3px, League Spartan 800 17 a 18px con 0.12em. Oliva sobre Menta para «Propuesta»; Hoja sobre la placa Oliva para «Próximamente».

## Do's and Don'ts

### Do:
- **Do** usar la regla de troquel de 3px (`--pliegue`) en Oliva como borde de todo contenedor y botón, y 1.5px (`--regla`) para las divisiones internas.
- **Do** dar a cada lote nuevo su etiqueta con los mismos campos, en el mismo orden, con rótulo Menta a la izquierda.
- **Do** reservar Hoja para lo que se pulsa o se mueve, y Musgo para donde Oliva y Hoja se cruzan.
- **Do** escribir todo título en League Spartan mayúscula con interlineado menor a 1 y `text-wrap: balance`.
- **Do** mostrar el relleno «por cargar» donde falta una foto real, en lugar de una imagen de archivo.
- **Do** animar solo con `--ease` (cubic-bezier(.16,1,.3,1)) entre 0.2 y 0.35s, y desactivar el movimiento con `prefers-reduced-motion`.

### Don't:
- **Don't** poner texto encima de una foto a sangre ni armar filas de tres tarjetas con íconos: es la landing verde de ONG que el sistema rechaza.
- **Don't** usar sombras exteriores difusas ni degradados decorativos.
- **Don't** redondear botones, lotes, etiquetas ni tablas; el radio es solo para ventanas de foto.
- **Don't** usar Baloo Thambi 2 en texto que no se pulsa, ni Figtree en títulos.
- **Don't** colocar una cabecera de tabla en mayúsculas tracked encima de un título de sección; solo encabeza tablas y listas con regla.
- **Don't** usar Musgo como fondo de sección o color de texto.
