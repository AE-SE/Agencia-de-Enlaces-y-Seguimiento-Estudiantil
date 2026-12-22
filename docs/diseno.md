# Sistema de diseño · "Mapa de trayecto", base visual Andén urbano

> Regla de este proyecto: **ningún elemento visual existe porque "se ve bonito"**. Cada color, letra, espacio y borde responde a una de estas cuatro razones, y aquí queda escrita cuál:
>
> 1. **Accesibilidad medible** (WCAG 2.2, daltonismo, legibilidad).
> 2. **Comprensión** (que una persona sin ayuda entienda qué hacer).
> 3. **Rendimiento** (teléfonos básicos, datos móviles limitados).
> 4. **Identidad** (el concepto propio y el logo de la agencia).
>
> Si una propuesta no puede justificarse con una de las cuatro, no entra.

> **Decisión del líder (11-nov-2026): el indicador mantiene las 4 estaciones** («Explorar → Postular → Llegar → Avanzar»). El alcance vigente ([ADR 0031](decisiones/0031-producto-y-organizacion.md)) cubre «Explorar» y «Postular»; «Llegar» y «Avanzar» quedan como etapas futuras, sin pantallas por ahora, y se mostrarán como próximas (con texto, no solo color) hasta que exista el trabajo de permanencia. Los tokens `estacion-*` y el componente `IndicadorEstacion` no cambian.

La idea (la línea de metro) está en la sección 1. La base visual vigente, **Andén urbano** (fondo blanco, superficies azul marino en modo oscuro, tokens de movimiento), se decidió en el [ADR 0029](decisiones/0029-base-visual-anden-urbano.md) y reemplaza la paleta crema anterior.

Fuente de verdad de los valores: [`diseno/tokens.json`](../diseno/tokens.json). El CSS se genera y verifica con `python3 scripts/tokens.py`.

---

## 1. La idea central

**La trayectoria del estudiante es una línea de transporte con estaciones.**

La señalética del transporte público está hecha para que cualquier persona, sin importar su edad, escolaridad o de dónde venga, sepa dónde está, hacia dónde va y qué viene después, sin preguntarle a nadie. Ese es exactamente nuestro problema: que una persona de Santiago y una de un sector rural entiendan lo mismo, igual de rápido.

De la idea salen reglas concretas:

| Elemento del metro | En la plataforma | Razón |
|---|---|---|
| Línea continua | Barra vertical de 4 px que recorre el flujo del estudiante | Comprensión: muestra progreso y orden sin leer |
| Estaciones | Las 4 etapas: **Explorar → Postular → Llegar → Avanzar** | Comprensión: el estudiante siempre sabe en qué etapa está |
| "Usted está aquí" | Estación actual marcada en el encabezado de cada página | Comprensión: orientación inmediata |
| Letreros con una sola instrucción | Una acción principal por pantalla | Comprensión: menos decisiones, menos abandono |
| Placas de señalética | Esquinas de 4 px, bordes nítidos | Identidad (ver sección 5) |

La idea también encaja con el logo: un **enlace** (la conexión, nuestro nombre) y una **flecha** (avanzar). El enlace se traduce en la *línea*; la flecha, en la *acción*.

---

## 2. Color

### 2.1 Por qué NO partimos de la "psicología del color"

Sería fácil escribir "el azul transmite confianza". No lo hacemos porque la evidencia no lo sostiene con la solidez que exige este proyecto: una revisión de Andrew Elliot en *Frontiers in Psychology* (2015) concluye que la investigación sobre color y funcionamiento psicológico está en una etapa incipiente y recomienda prudencia al aplicarla al mundo real. Usar esas afirmaciones como justificación sería justamente lo que queremos evitar: decidir por intuición disfrazada de ciencia.

Nuestras razones para el color son verificables: **contraste medido**, **distinción para personas con daltonismo** y **coherencia con el logo**.

### 2.2 Colores de marca: salen del logo

El logo ya existía y se usa en redes sociales, así que la marca manda: el azul y el coral se tomaron midiendo los píxeles del archivo original (`diseno/marca/logo-original.jpg`). Al ser un JPG, los valores pueden variar en ±2 por canal. Decisión registrada en el [ADR 0006](decisiones/0006-colores-desde-el-logo.md).

| Token | Valor (claro) | Origen | Uso |
|---|---|---|---|
| `linea` | `#0D325F` | Azul marino del logo (el enlace) | La línea de trayecto, enlaces, encabezados de estación, botón secundario |
| `accion` | `#F46E52` | Coral del logo (la flecha) | Botón de la acción principal |

**Por qué este par funciona con daltonismo aunque no venga de una paleta especial:** su diferencia de luminosidad es enorme (L\* 21 el azul, 62 el coral). La luminosidad se conserva con todos los tipos de daltonismo, así que en la simulación (Machado et al., 2009) los dos colores siguen muy separados: diferencia de color ΔE 68 en protanopía, 91 en deuteranopía y 96 en tritanopía, cuando una diferencia sobre 10 ya se nota claramente.

### 2.3 Colores de apoyo

Para lo que el logo no define, partimos de la paleta de Diseño Universal del Color de Masataka Okabe y Kei Ito, pensada para que la distingan personas con todos los tipos de visión del color. El daltonismo rojo-verde afecta a cerca del 8% de los hombres de origen europeo y al 5% de los de origen asiático, según su guía.

| Token | Valor (claro) | Origen | Uso |
|---|---|---|---|
| `exito` | `#009E73` | Verde azulado Okabe-Ito | Confirmaciones, requisito cumplido |
| `estacion-avanzar` | `#CC79A7` | Púrpura rojizo Okabe-Ito | Estación 4 |
| `alerta` | `#B42318` | Rojo oscuro (propio) | Errores, plazos que vencen, avisos de que no se puede postular o de que la vía de admisión está por confirmar (ADR 0041) |

**Por qué el error es rojo oscuro y no coral ni bermellón:** el coral ya es la acción principal. Un error del mismo tono confundiría "haz esto" con "algo salió mal". El rojo oscuro (L\* 40) se separa del coral (L\* 62) por luminosidad, que resiste el daltonismo (ΔE 23 a 25 en las tres simulaciones), y además todo error lleva ícono y palabra (regla 2.7).

**Limitación conocida:** con protanopía, el coral de "Postular" y el verde de "Llegar" quedan cerca (ΔE 13). Por eso las estaciones nunca se distinguen solo por color: siempre llevan número y nombre.

### 2.4 Variantes "texto": el mismo tono, ajustado para leerse

Algunos colores no alcanzan el contraste mínimo de WCAG para texto (4,5:1) sobre fondo claro. Esos tienen una variante **solo para texto**:

| Color | Como relleno | Como texto sobre `fondo` |
|---|---|---|
| Azul `linea` | 12,82:1 | el mismo `#0D325F` sirve como texto |
| Coral `accion` | 2,92:1, no sirve como texto | usar `accion-texto` `#A93A22` → 6,33:1 |
| Rojo `alerta` | 6,57:1 | el mismo `#B42318` sirve como texto |
| Verde `exito` | 3,42:1 (vale para íconos y bordes) | usar `exito-texto` `#00785A` → 5,48:1 |

El botón coral es válido aunque el coral tenga 2,92:1 contra el fondo: lo que identifica al botón es su texto, en tinta sobre coral (5,90:1).

Regla práctica: **un color de relleno nunca se usa como texto si tiene variante `-texto`.**

### 2.5 Neutros con temperatura

| Token | Valor | Razón |
|---|---|---|
| `fondo` | `#FFFFFF` | Blanco puro: el máximo contraste posible con el texto y con los colores de marca, y un lienzo neutro para el recorrido. Reemplaza el crema `#FAF7F2` anterior (ADR 0029). |
| `superficie` | `#FFFFFF` | Tarjetas y formularios. Se separan del fondo con borde, no con sombra. |
| `superficie-suave` | `#EFF4FB` | Bandas y bloques de apoyo. `texto` 15,57:1 y `texto-suave` 6,31:1 sobre ella. |
| `texto` | `#1C1B19` (tinta) | 17,21:1 sobre `fondo`. |
| `texto-suave` | `#4B5B6C` | 6,97:1: texto secundario que sigue cumpliendo AA con margen. |
| `borde` | `#718198` | 3,97:1: cumple el 3:1 que WCAG 1.4.11 exige a los bordes de componentes. |
| `marca-fondo` / `marca-texto` / `marca-linea` | `#0D325F` / `#FFFFFF` / `#8DB2E6` | Cabecera azul marino, igual en ambos temas. Texto 12,82:1 y línea 5,89:1 sobre ella. |

### 2.6 Modo oscuro

Se activa según la preferencia del sistema operativo y puede forzarse con `data-tema`. El fondo oscuro es azul marino (`#0A1D33`, superficie `#102B48`, apoyo `#173859`), de la misma familia que el logo. El azul marino de la línea casi desaparece sobre él (1,33:1), así que en modo oscuro la línea pasa a un azul claro del mismo tono (`#8DB2E6`, 7,80:1); el coral se mantiene. Todos los pares están verificados en ambos modos (44 de 44 cumplen; ver `python3 scripts/tokens.py --check`). Razón: accesibilidad (personas con fotofobia o baja visión) y respeto por la configuración del usuario.

### 2.7 Reglas de uso

- **Nunca solo color para transmitir información** (WCAG 1.4.1 y regla 2 de Okabe-Ito). Cada estación lleva color **+ número + nombre**; cada estado lleva color **+ ícono + palabra**.
- **El coral se gasta poco:** una sola acción principal por pantalla. Si todo es coral, nada lo es. **Decisión del líder (11-nov-2026):** el coral se usa solo en (1) el botón de la acción principal y (2) la sección de beneficios de la portada con fondo coral que describe el [ADR 0029](decisiones/0029-base-visual-anden-urbano.md). Los adornos (tren, rieles, parada o estación activa, indicadores del carrusel, subrayados de navegación, bordes de cabecera) usan `--color-linea` o los tokens de marca, nunca `--color-accion`.
- **Sin degradados ni sombras decorativas:** no aportan información, cuestan rendimiento en equipos básicos y son una señal de plantilla genérica.

---

## 3. Tipografía

### 3.1 Familia: Atkinson Hyperlegible Next + Atkinson Hyperlegible Mono

| Uso | Familia | Razón |
|---|---|---|
| Todo el texto | **Atkinson Hyperlegible Next** | Diseñada por el Braille Institute para lectores con baja visión: diferencia formas que suelen confundirse (l, I, 1; O, 0; b, d). Si funciona para baja visión, funciona para todos. |
| Cifras: puntajes, montos, porcentajes | **Atkinson Hyperlegible Mono** | Dígitos de ancho fijo: las columnas de puntajes y aranceles se alinean y se comparan de un vistazo. Es la misma familia, así que se ve coherente. |

**Por qué solo una familia (con su versión mono):** cada familia extra es una descarga más. En un teléfono con datos limitados, cada kilobyte cuenta (razón de rendimiento).

**Fuentes alojadas por nosotros, no cargadas desde Google Fonts:** el navegador del estudiante no le avisa a un tercero que visitó el sitio (privacidad) y no depende de otra conexión (rendimiento). Verificar la licencia (archivo `OFL.txt`) al descargar los archivos.

Cobertura verificada en A2: Next 400 y 700, y Mono 400 incluyen los caracteres del
español (ñ, Ñ, á, é, í, ó, ú, ü, ¿, ¡ y sus mayúsculas), comillas « » y el signo $.
`python scripts/fuentes.py --check` comprueba los archivos WOFF2. La página
Los caracteres se verifican con `scripts/fuentes.py`.
En el navegador se verificaron las tres fuentes, sin recursos de servidores externos
y sin desbordamiento a 360 px. Los archivos conservan la cobertura completa del ZIP;
suman 51.236 bytes. Procedencia y licencias en `public/fuentes/README.md`.

### 3.2 Tamaños

| Decisión | Valor | Razón |
|---|---|---|
| Tamaño base | `1rem` (16 px por defecto) | Se expresa en `rem` para respetar el tamaño de letra que la persona configuró en su teléfono (WCAG 1.4.4: el texto debe poder ampliarse al 200%). En campos de formulario, menos de 16 px hace que iPhone haga zoom automático. |
| Escala | razón 1,25 (tercera mayor) | Una escala moderada: los títulos se distinguen del cuerpo sin desbordar pantallas de 360 px. |
| Texto pequeño | `0.875rem` (14 px) | Sube desde `0.8rem` para que fechas y fuentes sigan legibles en teléfono. |
| Titular de escritorio | `4rem` (`--texto-5`) | Solo para el titular de la portada en pantallas anchas. |
| Interlineado del texto | 1,5 | Coincide con el espaciado que WCAG 1.4.12 exige que el texto soporte sin romperse. |
| Interlineado de títulos | 1,2 | Los títulos son cortos; más espacio separaría líneas que deben leerse como una unidad. |
| Largo de línea máximo | 68 caracteres | Dentro del rango de 45 a 75 caracteres que la tipografía editorial (Bringhurst) considera cómodo para leer. |
| Pesos | 400 y 700 | Dos pesos bastan para jerarquía; cada peso extra es otra descarga. |

---

## 4. Espacio y tamaño de toque

### Puntos de corte de portada y cabeceras

Las condiciones de `@media` se escriben en `rem` porque las variables CSS
no se pueden usar en ellas. `48rem` permite distribuir la navegación y la portada
en pantallas anchas. Las cabeceras interiores usan además `64rem` para separar
texto e ilustración en columnas. Las medidas dentro de las reglas usan tokens.
Se verifica la distribución a 360, 768 y 1280 px, con texto ampliado al 200 %.

Los controles del explorador usan rejillas para distribuir filtros y
resultados cuando hay espacio. El formulario conserva etiquetas visibles,
objetivos táctiles y el envío por URL para funcionar sin JavaScript.

| Decisión | Valor | Razón |
|---|---|---|
| Unidad base | 4 px, escala 4·8·12·16·24·32·48·64·80·96 | Un solo sistema evita decisiones arbitrarias ("¿13 o 15 px?") y mantiene alineación. |
| Objetivo táctil mínimo | **44 × 44 px** | WCAG 2.2 exige 24 px como mínimo (2.5.8, AA) y recomienda 44 px (2.5.5, AAA). Elegimos 44: pantallas pequeñas, dedos en movimiento, personas con temblor. |
| Anillo de foco | 3 px, color `foco` | Quien navega con teclado o lector de pantalla siempre ve dónde está. Contraste ≥ 3:1. |

---

## 5. Forma

| Decisión | Valor | Razón |
|---|---|---|
| Radio de esquinas | 4 px | Identidad: las placas de señalética son rectángulos de esquinas casi rectas. También diferencia la plataforma del estilo genérico de esquinas muy redondeadas. Es una razón de identidad, no de usabilidad, y así se declara. |
| Borde de componentes | 1 px `borde` | Separa sin sombras; cumple 3:1. |
| Línea de trayecto | 4 px `linea` | Debe verse como una línea de metro: gruesa y continua. |
| Sombras | Ninguna, salvo menús flotantes | No aportan información y cuestan rendimiento. |

---

## 6. Íconos

- **Librería:** Lucide (licencia ISC, permite uso comercial). Una sola librería = estilo consistente.
- **Siempre con texto al lado.** Un ícono solo es ambiguo: la lupa puede ser "buscar" o "ampliar". Excepción: botón de cerrar, con `aria-label`.
- Tamaño 20 o 24 px, trazo de 2 px, dentro de un objetivo táctil de 44 px.
- Prohibidos: emojis como íconos o viñetas.

---

## 7. Movimiento

- Duraciones de 150 y 220 ms para respuestas (botones, estados). Para la aparición de contenido hay tokens propios: `entrada` 850 ms, `escalon` 90 ms entre elementos, `fundido` 180 ms y `carga` 1600 ms. La curva común es `--mov-curva`.
- Solo para explicar un cambio (algo aparece, se abre, avanza la línea). Nunca decorativo.
- Con `prefers-reduced-motion`, todas las duraciones pasan a 0 (WCAG 2.3.3). `tokens.py` lo genera desde `tokens.json`, así que un token de movimiento nuevo queda cubierto solo.

---

## 8. Escritura (también es diseño)

- **Tuteo, español de Chile, frases cortas** (menos de 20 palabras cuando se pueda).
- **Siglas explicadas la primera vez:** "Formulario Único de Acreditación Socioeconómica (FUAS)".
  Después, la sigla va en `<abbr>` con subrayado punteado (`Sigla`, `docs/componentes.md`). El punteado la distingue de un enlace (subrayado continuo) sin usar color, porque «nunca información solo con color» (sección 2.7). Es una pista extra: el nombre completo ya está escrito la primera vez, porque el `title` no se muestra en pantallas táctiles.
- **Botones con verbo y resultado:** "Comparar carreras", no "Continuar" ni "Enviar".
- **Errores que dicen qué pasó y cómo arreglarlo:** "Falta tu puntaje de Matemática 1. Escríbelo para calcular", no "Error de validación".
- **Nunca culpar ni etiquetar** al estudiante (AGENTS.md, sección 2.4).

---

## 9. Logo

Archivos en `public/marca/`, redibujados como vectores a partir del único original disponible (`diseno/marca/logo-original.jpg`, 1600 × 1600 px). El procedimiento queda en `scripts/marca/vectorizar_logo.py` para poder repetirlo.

| Archivo | Uso |
|---|---|
| `logo-horizontal.svg` | Encabezado del portal, documentos, presentaciones. Cambia solo a su versión clara cuando el sistema está en modo oscuro. |
| `logo-horizontal-oscuro.svg` | Fondos oscuros fijos (videos, presentaciones con fondo oscuro). |
| `simbolo.svg` | Espacios pequeños donde el texto no se leería. |
| `public/iconos/` | Favicon e íconos de la PWA (192, 512, 512 adaptable y 180 para iPhone). |

**Reglas de uso:**

- **Nunca el logo azul marino sobre fondo negro u oscuro:** su contraste es de 1,6:1 y prácticamente no se ve. Ese es el caso del archivo original (fondo negro): en fondos oscuros usar `logo-horizontal-oscuro.svg`.
- **Tamaño mínimo del logo horizontal:** 160 px de ancho en pantalla. Bajo eso, el texto "ESTUDIANTIL" deja de leerse con claridad; usar el símbolo.
- **Espacio libre alrededor:** al menos la altura de la flecha del símbolo en cada lado, para que nada lo tape ni lo confunda.
- **No deformar, rotar, recolorear ni agregar sombras.**
- **La tipografía del logo es parte de la imagen**, no se usa en la interfaz. La interfaz usa Atkinson Hyperlegible por legibilidad (sección 3).

**Accesibilidad:** el logo es una imagen, así que en la página lleva un texto alternativo con el nombre completo ("Agencia de Enlace & Seguimiento Estudiantil"). WCAG exime a los logotipos del requisito de contraste del texto (criterio 1.4.3), pero igual elegimos versiones que se vean bien en cada fondo.

---

## Ilustraciones y composición de la portada

El tren relaciona las estaciones con el recorrido de la página. Las diagonales
separan sus secciones mediante la identidad de señalética del ADR 0029.
Las ilustraciones acompañan textos y enlaces que explican cada acción y llevan
`aria-hidden="true"` para evitar anuncios decorativos.

En `Tren.tsx`, las coordenadas, los radios y los grosores de trazo pertenecen al
sistema de coordenadas del `viewBox`. Definen las proporciones internas del arte.
El tamaño que ocupa cada SVG en la página se controla desde CSS con los tokens
`--alto-arte` y `--espacio-*`. Los colores usan los tokens de marca en ambos temas.

El logo se ajusta al espacio disponible junto al menú mediante flexbox y
`--ancho-logo`. Los textos utilizan la medida máxima `--medida` y el interlineado
de títulos existente. El indicador activo del carrusel usa `--espacio-3`, además
del estado anunciado y del color. El cartel de plazos conserva su orientación
horizontal para facilitar la lectura.

En el logo para fondos oscuros, las partes azul claro tienen contraste 5,89 a 1
y las partes coral, 4,39 a 1 sobre la cabecera azul marino. Se conserva el archivo
de marca según las reglas del logotipo de la sección 9. El fondo de marca es el
mismo en ambos temas. Las pruebas leen los colores del SVG y el fondo calculado,
capturan ambos temas a 360 px y comprueban con axe los enlaces de navegación.

La opacidad `0.1` atenúa la diagonal decorativa del héroe para separarla del
contenido. La opacidad `0.4` distingue controles deshabilitados del carrusel,
acompañada del atributo nativo `disabled` y de su nombre accesible. Estos valores
permiten distinguir las capas decorativas y los estados de los controles.
El quiebre de `48rem` permite presentar dos columnas y la navegación de escritorio
cuando hay espacio. Esta condición sigue el patrón de media queries del proyecto.
Se comprueba el comportamiento a 360, 768 y 1280 px, con texto al 200 %.

El titular de portada usa `--texto-3` en teléfono para que «educación» conserve
la palabra completa a 360 px con texto al 200 %. Desde `48rem` usa `--texto-5`.

La altura del encabezado se mide con `ResizeObserver` y se propaga como
`--alto-cabecera-portal`. Esta medida calculada y `--espacio-4` dejan visible el
destino de cada ancla. Con JavaScript desactivado, el encabezado permanece en el flujo del
documento y acompaña el desplazamiento de la página.

La página interna `/componentes/navegacion` permite probar estos componentes en
desarrollo y responde 404 en producción, como la guía de componentes. Las pruebas
de `tests/navegacion/` se ejecutan con `npm run test:navegacion`. También forman
parte de `npm run test:a11y`, después de las pruebas contra la compilación.

## Cabecera interior compartida

`CabeceraInterior` presenta un recorrido de cuatro enlaces, con `aria-current="page"`
y negrita para identificar la página actual. El logo enlaza al inicio por convención.
El foco usa `--color-marca-texto` sobre el fondo de marca y los enlaces se subrayan.
En teléfono los enlaces ocupan dos filas y la cabecera permanece en el flujo.
Desde `48rem` caben en una fila; desde `64rem` texto e ilustración ocupan columnas iguales.
Bajo `48rem` la ilustración no se muestra: es decorativa y ocupaba casi una pantalla
entre el título y la herramienta (buscador, datos de la ficha, calendario).
Los breakpoints se expresan en `rem` porque las condiciones de media queries no
admiten variables CSS. Los demás tamaños, espacios y tiempos usan tokens.
El riel y las ilustraciones reutilizan la identidad del ADR 0029 para orientar el recorrido.
Los títulos usan `--texto-1` en teléfono y `--texto-4` en pantallas anchas.
Así «Administración de Empresas» cabe a 360 px con texto al 200 % sin partir
palabras ni desbordar. `break-word` conserva la salida para palabras más largas.
La reducción de movimiento elimina las entradas animadas y el foco permanece visible.
Las pruebas montan las variantes desde `tests/fixtures/cabeceras.tsx`.
Su ruta se crea temporalmente, se retira junto con su tipo generado y queda fuera de producción.
La ficha de carrera integra esta cabecera y conserva las fuentes de cada indicador.

**Todas las páginas interiores la usan** (carreras, ficha, comparador, beneficios,
simulador, FUAS, preguntas, Quiénes somos, transparencia, hoja, meta, ocupaciones y mapa), para que la persona reconozca
dónde está con el mismo recorrido en todo el portal. El recorrido no suma paradas:
una página que no es parada se cuelga de su **parada madre**, que lleva el tren y
`aria-current="true"` (no `"page"`, porque no es esa página): ocupaciones y mapa →
Carreras; hoja y meta → Comparador; simulador y FUAS → Beneficios. Preguntas, Quiénes somos y Transparencia no son parte de
la trayectoria: no marcan parada ni muestra el indicador de estación. La estación del
indicador sale de un mapa explícito en `CabeceraInterior.tsx`, no de la ruta.

Al imprimir se ocultan el logo, el recorrido, el indicador y la ilustración; el título
y la introducción quedan en `--color-texto` sin fondo, para que una ficha o una hoja
impresa diga de qué es.

### Ficha de carrera

La ficha reutiliza el recorrido compartido y las ilustraciones de
`app/_componentes/Tren.tsx`. El módulo anterior del portal reexporta las
ilustraciones para conservar los consumidores existentes.
Las tarjetas permiten encoger el contenido y usan `break-word` como salida
para palabras que superen su ancho. Los títulos de los datos usan `--texto-1`.
Las etapas futuras y el aviso móvil se derivan de la lista de `IndicadorEstacion`.
Las pruebas recorren enlaces con teclado, comprueban foco y objetivos táctiles,
ambos temas, 360, 768 y 1280 px, texto al 200 % y ausencia de JavaScript.
En cada tamaño se verifica que los títulos conserven las palabras completas.
Las capturas producidas por las pruebas usan datos de muestra.

Las ponderaciones para postular se muestran como lista de definiciones, no como tabla: a 360 px con el texto al 200 % dos columnas no caben y desbordaban la tarjeta. El nombre del factor se ajusta en líneas y el porcentaje, en `--fuente-cifras`, queda siempre a la derecha. Solo aparecen los factores que aportan; «Historia y Ciencias Sociales, o Ciencias» cuenta una vez y explica que se usa la prueba de mayor puntaje. Una carrera sin ponderaciones cargadas dice «Sin datos suficientes» y el motivo, como el resto de las tarjetas.

La acreditación se explica según su estado: «7 años» con las fechas de inicio y término, «No acreditada», «Bajo tutela» o «En renovación». Siempre dice su período y su fuente, y enlaza la CNA, porque cambia. «En renovación» es lo que la CNA publica como «acreditada (en proceso)»: la institución inició su renovación a tiempo y la Ley 20.129 (artículo 16 bis) la mantiene acreditada hasta la decisión; la tarjeta lo explica y enlaza la ley, sin años ni fechas porque la CNA no los publica. Si la fecha de término ya pasó, el titular dice «Por confirmar» y un aviso en negrita pide confirmarla en la CNA. Antes decía «Terminada», pero el 12-dic-2026 las 21 instituciones con la fecha ya pasada en la matrícula 2026 seguían acreditadas según la CNA: una fecha pasada no prueba que la acreditación terminó.

El puntaje de corte dice qué mide («Puntaje ponderado de la última persona seleccionada por la vía regular») y que es «Elaboración propia con Datos abiertos DEMRE 2026», porque lo calculamos nosotros y la fuente lo exige. Si no se puede asegurar el número, la tarjeta explica por qué en vez de mostrarlo: el DEMRE quita registros de sus datos abiertos, o la carrera tuvo menos de 8 seleccionados. Las carreras fuera del sistema de admisión del DEMRE dicen que el DEMRE solo publica datos de las suyas. «Bajo tutela» no se presenta como falta de calidad: se dice lo que informa Mineduc y, en un centro de formación técnica, lo que establece la Ley 20.910.

### Tarjetas del explorador

Las tarjetas separan identidad y datos con los colores de marca existentes.
El título usa `--texto-1` y el bloque de identidad, `--espacio-4`, para conservar
palabras completas a 360 px con texto al 200 %, también al pasar a dos columnas.
Cada cifra declara si corresponde a toda la carrera en la institución o a la
sede y jornada. La medida, el período, la fuente y la fecha acompañan su valor.

### Espera accesible del explorador

Al llegar desde otra página, Next.js muestra estas tarjetas mientras carga el
explorador. El aviso de carga se anuncia sin mover el foco ni bloquear la navegación.

Al enviar un formulario válido se anuncia «Buscando carreras…». Las tres tarjetas
son decorativas: no representan la cantidad de resultados y quedan ocultas para
lectores de pantalla. El ciclo usa `--mov-carga` y solo se anima si la persona
no pide movimiento reducido. La espera se limita al formulario; la paginación
y «Quitar filtros» conservan sus enlaces. No tiene tiempo máximo ni cancelación;
al volver con el historial, `pageshow` restaura los resultados. Sin JavaScript,
la búsqueda y los filtros mantienen el formulario GET y su navegación normal.

### Controles del comparador

Con carreras elegidas, una acción principal coral permite ir directamente a los datos comparados. El destino funciona con teclado y sin JavaScript, tanto en la tabla como en la vista por carrera del teléfono. «Buscar» pasa a acción secundaria mientras haya carreras elegidas.

Cada carrera elegida es una tarjeta con los colores de marca, igual que el bloque de identidad de las tarjetas del explorador, y su nombre completo en negrita. «Quitar carrera» va subrayado sobre ese fondo, sin relleno, para no competir con la única acción principal (coral): «Buscar» mientras no hay carreras elegidas y «Ver comparación de carreras» cuando las hay. Los resultados para agregar son filas con separador y enlace subrayado. El buscador conserva su formulario GET, que funciona sin JavaScript. No se cambia el ancho de la página ni el quiebre de palabras de la tabla (ver el comparador a 200 %).

### Cabecera y tarjetas del comparador

El comparador usa la cabecera compartida (`CabeceraInterior`), igual que el explorador y la ficha: la persona reconoce el recorrido en todo el portal. Las carreras elegidas son tarjetas con el nombre en negrita y la institución y la sede debajo, con un ícono junto a «Quitar carrera» y a «Buscar»: el ícono acompaña al texto, nunca lo reemplaza. Una celda sin dato lleva borde discontinuo además del texto «Sin datos suficientes», para no transmitir la ausencia solo con color. En escritorio, la tabla usa una cuadrícula de una cuarta parte para la etiqueta y tres cuartas para las celdas, y la cabecera de carreras sigue esa misma cuadrícula (margen de 25 %). El HTML va en minúsculas para los lectores de pantalla; la mayúscula de los nombres es solo visual.

### Comparador en teléfono: dos columnas

En teléfono, la tabla muestra dos carreras lado a lado; con tres elegidas, un grupo de opciones («Elige dos carreras para comparar») decide cuáles se ven, sin JavaScript (`:has()` sobre el botón de opción marcado). En escritorio se ven las tres. Cada opción lleva el nombre de la carrera y su institución, porque el uso principal es comparar la misma carrera en dos instituciones. Cuando el contenedor baja de 20em (por ejemplo, 360 px con el texto al 200 %), dos columnas ya no dejan ancho útil y la comparación vuelve a un bloque por carrera, para cumplir el reflujo (WCAG 2.2, criterio 1.4.10). Justificación: en la medición con personas se pidió ver la comparación lado a lado ([resultados](medicion-usuarios.md)); un bloque por carrera obligaba a recordar el dato de la primera al leer la segunda.

### Secciones del comparador

Las once filas del comparador van en cuatro grupos que responden una pregunta de la persona: «Cuánto cuesta», «Cómo entrar», «Cómo es estudiarla» y «Después de titularte» (`GRUPOS_DE_FILAS`, `lib/datos/indicadores-vista.ts`). Justificación: una lista plana de once datos obliga a leerlo todo para encontrar uno; el título de cada grupo permite saltar con un lector de pantalla por la lista de encabezados (grupo en nivel 2 y fila en nivel 3 en la tabla; en el bloque por carrera, grupo en 3 y fila en 4). Cada fila está en un solo grupo, y una prueba lo comprueba. La hoja de decisión usa los mismos grupos, en pantalla y en el texto descargable. Los grupos no ordenan ni destacan carreras: solo ordenan los datos. El título del grupo lleva una línea de `--color-linea` y `--texto-2`, sin color nuevo. El tramo de ingreso es un texto largo y parte en los espacios; las cifras no se parten.

### Acceso a Mi meta

El encabezado incluye un enlace «Mi meta», también en el menú móvil de la portada. Permite volver a las preferencias guardadas sin abrir de nuevo una ficha. En las páginas interiores va junto a la marca, como acceso auxiliar, para conservar las cuatro paradas del recorrido. Usa los colores, el foco y el objetivo táctil del encabezado; en la página de meta indica la ubicación con `aria-current="page"`.

### Portada: carrusel y cabecera

El carrusel reúne accesos a carreras, comparación, puntaje, meta, beneficios, FUAS, admisión, ocupaciones, preguntas y fuentes. Conserva flechas y contador, sin avance automático. Las escenas nuevas usan rieles, colores existentes e iconos de calculadora, meta y orientación. Al cambiar de diapositiva, una llegada de `--mov-entrada` explica la transición y termina; en el metro se mueve solo el convoy sobre los rieles. Los tokens anulan el movimiento si la persona pide movimiento reducido.

La cabecera de portada ofrece «Simulador de puntaje» en su navegación de escritorio y menú móvil, junto a «Mi meta». Reutiliza los enlaces y su foco para dar acceso directo a la herramienta existente.

El aviso vigente del FUAS aparece antes de la presentación y del carrusel, en todo el ancho de la cuadrícula. Su orden visual coincide con el DOM para que también se lea primero con tecnología de asistencia. Conserva las fuentes y la lógica de fecha: sin JavaScript no afirma un cierre dependiente del día.

### Beneficios

La página de beneficios usa la misma cabecera compartida que el explorador, la ficha y el comparador (`CabeceraInterior`), con accesos separados a los plazos de beneficios, al calendario de admisión y a la búsqueda de beneficios. La portada enlaza directamente a ambos calendarios, y «Mi meta» enlaza al calendario de admisión completo. Justificación: la persona distingue los plazos de beneficios de las fechas del proceso de admisión y puede llegar a cada calendario sin fijar primero una carrera ni recorrer el catálogo.

La búsqueda de beneficios filtra el catálogo en el dispositivo y requiere JavaScript; no es un formulario GET como el explorador de carreras. Sin JavaScript se conserva el catálogo completo, sus fuentes y el calendario, con un aviso junto al buscador. Una prueba de accesibilidad comprueba que cada beneficio y cada plazo muestren su fuente y su fecha sin JavaScript.

### Espacio publicitario (ADR 0040)

El aviso va en un recuadro de borde punteado (`--borde` dashed, `--color-borde`) sobre `--color-superficie`, con el rótulo «PUBLICIDAD» en texto, antes del contenido (`EspacioPublicitario`). Justificación: la Ley 19.496 sanciona la publicidad que induce a error, y un aviso que se confunda con una ficha o una cifra del sitio haría eso. Lo que distingue el aviso es el rótulo escrito, no el color (WCAG 1.4.1), y lo anuncia también a quien usa lector de pantalla (`aside` con `aria-label="Publicidad"`). El borde punteado sigue la convención del sitio para un espacio vacío (un `DatoOficial` sin dato): mientras no haya anunciante, el espacio está vacío. Cuando se firme el primer aviso se revisa la forma, para que no se lea como «sin dato». No usa coral, que marca la acción principal, ni el estilo de botón. Va al final del contenido principal, después de la tarea de la página, y solo en la portada, `/beneficios` y `/preguntas`. Sin tokens nuevos.

### Resultados del buscador del comparador

El comparador muestra la página completa del buscador compartido (hasta 25 resultados) y ofrece enlaces «Página anterior» y «Página siguiente». Conserva la búsqueda, los filtros y las carreras elegidas; los enlaces funcionan sin JavaScript y tienen objetivo táctil y foco con tokens. Esto permite llegar a coincidencias que antes se ocultaban después de las diez primeras. Las carreras ya elegidas se omiten de cada página.

### Sugerencia de búsqueda y orden de la navegación

La sugerencia de búsqueda se explica con texto y enlace («¿Buscabas…?»), sin depender de color ni sustituir silenciosamente lo escrito. Conserva filtros y selección en el enlace del comparador. «Mi meta» es el último enlace de navegación de portada para quedar en el extremo derecho en escritorio; en móvil conserva el mismo orden de lectura.

### Organización de filtros de carreras

Los filtros compartidos usan tres selectores compactos (tipo de institución, región y jornada) y un campo de instituciones con etiquetas y sugerencias nativas del catálogo oficial. Cada selector permite una opción o todas; las instituciones admiten selección múltiple. Las URL antiguas con varios valores siguen filtrando los resultados; al aplicar desde los controles se elige una opción por grupo. En escritorio se muestran en dos columnas y en móvil se apilan. Esto reduce el desplazamiento y conserva etiquetas visibles, controles táctiles y navegación sin JavaScript. Las etiquetas elegidas y la entrada para añadir otra institución comparten un único borde de campo; se distribuyen en líneas según el espacio disponible para que la selección y la escritura se perciban como un mismo control. Las instituciones incluyen universidades, institutos profesionales y centros de formación técnica; no se presentan todas como universidades. Al aplicar, el panel conserva las selecciones y permanece abierto.

Al elegir una institución se fija como etiqueta y el campo queda libre para añadir otra. Cada etiqueta tiene un botón «Quitar [nombre]» con objetivo táctil y foco visible. La selección se anuncia a lectores de pantalla, no admite duplicados y se envía como valores repetidos del formulario GET. Un borrador incompleto pide elegir una sugerencia antes de enviar.

Al enviar la búsqueda o aplicar filtros, el formulario añade `ver=resultados`. Cuando la respuesta se muestra sin error, el foco pasa al inicio de los resultados y la página se desplaza suavemente hasta ellos. Con movimiento reducido el desplazamiento es inmediato. Los enlaces para agregar carreras no conservan esa marca, evitando saltos al modificar la comparación. Sin JavaScript el formulario sigue funcionando sin desplazamiento programático.

### Continuidad entre páginas del portal

La cabecera interior reutiliza la navegación de la portada: las mismas herramientas conservan nombre, orden y posición; Mi meta queda al extremo derecho. El recorrido de estaciones permanece como orientación secundaria. Comparador, simulador, meta y páginas de ayuda usan el ancho exterior y los márgenes del explorador (ancho-sitio, espacio-4 en móvil y espacio-8 en escritorio), con el mismo inicio y cierre vertical del contenido. Los párrafos y formularios de lectura mantienen medida como límite interior, alineados al eje izquierdo común, para evitar líneas excesivamente largas. Así la navegación no cambia al pasar de una herramienta a otra y la lectura conserva su comodidad.

## 10. Pendientes


- [x] Colores del logo medidos y tokens ajustados (ADR 0006).
- [ ] Pedir al diseñador original del logo (si existe) los valores exactos, para eliminar el margen de ±2 del JPG.
- [x] Verificar cobertura de caracteres del español en ambas familias (A2, comprobación de WOFF2 con `scripts/fuentes.py`).
- [ ] Probar la paleta con al menos una persona con daltonismo (recomendación de Okabe e Ito: los simuladores son solo aproximaciones).
- [ ] Prueba con 5 usuarios reales, al menos uno de zona rural.

### Tokens de forma del mapa de carreras (ADR 0037)

Trazos, anchos y alturas del mapa usan tokens del grupo `forma`, con su razón en el ADR 0037: anillos de foco y bordes de campo según WCAG 2.2 (1.4.11 y 2.4.7), y cifras en `rem` según 1.4.4.

---

## Fuentes

- Okabe, M. e Ito, K. *Color Universal Design: How to make figures and presentations that are friendly to colorblind people.* https://jfly.uni-koeln.de/color/
- Elliot, A. J. (2015). *Color and psychological functioning: a review of theoretical and empirical work.* Frontiers in Psychology, 6. https://doi.org/10.3389/fpsyg.2015.00368
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2.* https://www.w3.org/TR/WCAG22/ — criterios 1.4.1, 1.4.3, 1.4.4, 1.4.11, 1.4.12, 2.3.3, 2.5.5, 2.5.8.
- Braille Institute. *Atkinson Hyperlegible Next y Mono.* https://www.brailleinstitute.org/freefont/
- Bringhurst, R. *The Elements of Typographic Style* (largo de línea de 45–75 caracteres).
- Lucide. https://lucide.dev (licencia ISC).
- Machado, G. M., Oliveira, M. M. y Fernandes, L. A. F. (2009). *A Physiologically-based Model for Simulation of Color Vision Deficiency.* IEEE Transactions on Visualization and Computer Graphics, 15(6). Matrices usadas para simular daltonismo (severidad máxima).
