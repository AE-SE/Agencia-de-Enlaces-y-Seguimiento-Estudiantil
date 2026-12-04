# C12 · Revisión de trazabilidad del 1 de diciembre de 2026

Estado: revisión complementaria de las 30 variantes de [la primera pasada](verificacion-de-fichas.md). No sustituye el contraste de cada cifra con su archivo oficial ni la segunda pasada del 11 de diciembre.

**Actualización posterior:** el [ADR 0041](../decisiones/0041-carreras-sin-estudiantes-nuevos.md) identifica la variante USACH `I71S1C20J1V1` como vigente sin estudiantes nuevos en 2026; la variante V2 es la que tiene el código DEMRE 16005. El contraste del 1 de diciembre que sigue es histórico y no asigna ese código a V1. El ADR documenta el tratamiento de la vigencia y de los casos de admisión por confirmar.

## Método y alcance

- Se consultaron las 30 URL de la muestra publicada el 26 de noviembre, sin seleccionar nuevas variantes; todas respondieron HTTP 200.
- Se revisó el texto publicado de cada bloque: definición, período, enlace oficial y fecha de consulta; en duración se distinguieron las fuentes de la formal y de la real.
- El código revisado corresponde a `446c7718cbf3ab229ee1aa272c42dade3132e9d8` de `main`. Esto identifica la referencia de código, no acredita por sí solo la versión desplegada durante las consultas.
- Se compararon duración formal, arancel, matrícula y costo del primer año con el registro del 26 de noviembre: sin diferencias en las 30 variantes. Las 28 sumas visibles de arancel más matrícula son correctas. Las otras dos conservan la ausencia de matrícula y de total.
- Los 16 bloques de comparación de empleabilidad explican el método y dicen «Elaboración propia», con período, fuente y fecha. Uno informa falta de comparación entre instituciones y conserva el promedio del área.
- Esta lectura verifica la presencia de los enlaces, no la disponibilidad ni el contenido de los archivos oficiales enlazados. No permite afirmar coincidencia del 100 % con las fuentes.

## Resultado por indicador

| Indicador | Fichas con cifra | Control de contexto y trazabilidad |
|---|---:|---|
| Empleabilidad al primer año | 18 | Definición, período, fuente y fecha visibles |
| Duración real | 14 | Semestres, titulados 2024, fuente y fecha separados de la duración formal |
| Ingreso al cuarto año | 13 | Tramo bruto mensual, cohortes y pesos de septiembre de 2025; fuente y fecha |
| Retención de primer año | 17 | Cohorte 2024–2025, definición, fuente y fecha |
| Continuidad de estudios | 18 | Período, definición, fuente y fecha |
| Vacantes | 6 | Período, definición, fuente y fecha |
| Puntaje de corte | 5 | Selección regular 2026, elaboración propia, fuente y fecha |

En las demás fichas la ausencia del indicador se explica con texto; no se interpreta como cero. El cuadro siguiente transcribe lo observado, no reemplaza una clave de respuestas de las sesiones.

## Registro por variante

Duración real en semestres. «Traza» confirma definición, período, enlace oficial y fecha en los bloques con dato; no certifica exactitud.

| Variante | Empleabilidad | Duración real | Retención | Continuidad | Traza |
|---|---:|---:|---:|---:|---|
| [I456S1C17J2V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/cft-ceduc-ucn/instrumentacion-y-control-industrial-casa-central-coquimbo-i456s1c17j2v1) | 81,52 % | 6,5 | 65,22 % | 27,17 % | Sí |
| [I913S1C2J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/cft-de-la-region-del-libertador-general-bernardo-o-higgins/tecnico-de-nivel-superior-en-educacion-parvularia-sede-san-vicente-i913s1c2j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I143S12C15J2V2](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-aiep/ingenieria-en-informatica-sede-puerto-montt-i143s12c15j2v2) | 76,73 % | 10,1 | 61,5 % | 9,75 % | Sí |
| [I218S1C176J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/cft-de-enac/tecnico-en-rehabilitacion-por-uso-de-drogas-casa-central-santiago-i218s1c176j1v1) | 50,7 % | 6,1 | 62,71 % | 20,74 % | Sí |
| [I111S6C67J2V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-duoc-uc/ilustracion-sede-san-carlos-de-apoquindo-i111s6c67j2v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I902S1C26J2V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/cft-de-la-region-de-arica-y-parinacota/tecnico-de-nivel-superior-en-gestion-de-recursos-humanos-campus-las-acacias-i902s1c26j2v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I84S2C383J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-los-lagos/tecnico-universitario-en-transporte-maritimo-costero-sede-puerto-montt-i84s2c383j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I71S1C20J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-santiago-de-chile/ingenieria-civil-en-mecanica-casa-central-santiago-i71s1c20j1v1) | 93,2 % | 15,3 | 79,55 % | 3,6 % | Sí |
| [I116S39C22J2V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-santo-tomas/tecnico-en-sonido-sede-san-joaquin-i116s39c22j2v1) | 35,98 % | 7 | 73,21 % | 11,79 % | Sí |
| [I143S26C114J2V2](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-aiep/tecnico-en-administracion-de-empresas-mencion-comercio-exterior-sede-bellavista-i143s26c114j2v2) | 68,31 % | 5,7 | 66,64 % | 40,47 % | Sí |
| [I39S6C180J4V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-san-sebastian/ingenieria-en-administracion-de-empresas-sede-santiago-i39s6c180j4v1) | 83,93 % | Sin cifra | Sin cifra | 11,32 % | Sí |
| [I72S1C819J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-valparaiso/ingenieria-en-gestion-logistica-casa-central-valparaiso-i72s1c819j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I94S1C207J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-catolica-de-temuco/ingenieria-civil-en-obras-civiles-casa-central-temuco-i94s1c207j1v1) | 80,72 % | 15,4 | 77,42 % | 0 % | Sí |
| [I906S1C20J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/cft-de-la-region-de-tarapaca/tecnico-de-nivel-superior-electricidad-industrial-sede-central-alto-hospicio-i906s1c20j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I10S7C31J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-mayor/psicologia-sede-manuel-montt-i10s7c31j1v1) | 48,52 % | 10,7 | 92,78 % | 4,19 % | Sí |
| [I895S1C9J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-o-higgins/pedagogia-en-matematica-sede-rancagua-i895s1c9j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I86S5C62J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/pontificia-universidad-catolica-de-chile/licenciatura-en-astronomia-campus-san-joaquin-i86s5c62j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I143S15C42J1V2](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-aiep/tecnico-deportivo-sede-barrio-universitario-i143s15c42j1v2) | 36,75 % | 6 | 67,75 % | 14,38 % | Sí |
| [I143S6C42J2V2](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-aiep/tecnico-deportivo-sede-vina-del-mar-i143s6c42j2v2) | 36,75 % | 6 | 67,75 % | 14,38 % | Sí |
| [I84S1C485J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-los-lagos/tecnico-de-nivel-superior-en-enfermeria-casa-central-osorno-i84s1c485j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I39S2C6J2V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-san-sebastian/trabajo-social-sede-concepcion-i39s2c6j2v1) | 61,21 % | 11 | 67,74 % | 2,71 % | Sí |
| [I91S2C106J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-catolica-del-norte/nutricion-y-dietetica-sede-coquimbo-i91s2c106j1v1) | 52 % | Sin cifra | 77,55 % | 4,71 % | Sí |
| [I100S29C21J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-inacap/ingenieria-en-mantenimiento-industrial-sede-talca-i100s29c21j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I100S9C366J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-inacap/tecnico-en-construccion-sede-valdivia-i100s9c366j1v1) | 61,77 % | 7,4 | 68,24 % | 34,24 % | Sí |
| [I100S33C272J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-inacap/administracion-turistica-internacional-sede-concepcion-talcahuano-i100s33c272j1v1) | 54,66 % | 10,8 | 77,18 % | 4,11 % | Sí |
| [I171S1C26J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-escuela-de-comercio-de-santiago/ingenieria-en-comercio-internacional-casa-central-santiago-i171s1c26j1v1) | 85,11 % | Sin cifra | 70,73 % | 3,97 % | Sí |
| [I117S1C45J4V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-iacc/tecnico-en-administracion-financiera-casa-central-santiago-i117s1c45j4v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |
| [I123S2C50J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-de-chile/ingenieria-en-mecanica-automotriz-y-autotronica-casa-central-santiago-i123s2c50j1v1) | 72,55 % | Sin cifra | 76 % | 3,62 % | Sí |
| [I100S41C364J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/ip-inacap/tecnico-en-automatizacion-y-robotica-sede-san-pedro-de-la-paz-i100s41c364j1v1) | 77,55 % | 7,5 | 68,03 % | 28,11 % | Sí |
| [I77S1C76J1V1](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-magallanes/ingenieria-en-construccion-casa-central-punta-arenas-i77s1c76j1v1) | Sin cifra | Sin cifra | Sin cifra | Sin cifra | Sí |

## Hallazgos y seguimiento

| Hallazgo | Gravedad | Tratamiento |
|---|---|---|
| Los bloques SIES de la ficha no aclaran junto a cada dato que su nivel es carrera genérica–institución y no sede–jornada | Moderada | Corrección de texto en `DatoOficial`, `Duracion` e `IngresoTramo`; comprobar después de la fusión y publicación |
| La ausencia de código DEMRE en la carga se presenta como certeza de ingreso directo; observado en USACH, `I71S1C20J1V1` | Moderada | Corregir la explicación en ficha, comparador y hoja: solo se conoce la falta de datos cargados. El código de la carrera fue contrastado con la USACH; el cruce exacto de la variante y la carga DEMRE 2027 sigue pendiente |
| La muestra original dejó fuera 14 fichas de la última página | Limitación del muestreo | Conservarla como primera pasada; el sorteo del 11 de diciembre debe incluir todo el listado |

El nivel de origen se documenta en [el diccionario](diccionario.md#indicador), [las fuentes](../fuentes.md#n1--empleabilidad-y-duracion-2026-11-20) y el [ADR 0011](../decisiones/0011-comparacion-de-programas.md). La corrección agrega texto con los estilos existentes para evitar atribuir a una sede una cifra de toda la carrera; no cambia indicadores, períodos, fuentes ni cálculos. Además, `oferta-mapeo.ts` arma `admision_centralizada: false` cuando `codigo_demre` es nulo: ese estado no demuestra que la variante esté fuera del sistema. Los textos se corrigen para expresar solo la falta de datos cargados.

### Contraste de la carrera de la USACH

El 1 de diciembre de 2026 se consultó la [ficha oficial de admisión de Ingeniería Civil en Mecánica de la USACH](https://admision.usach.cl/carreras/ingenieria-civil-en-mecanica). La página identifica el código DEMRE **16005** y publica vacantes y ponderaciones para Admisión 2027. La [ficha institucional en PDF](https://admision.usach.cl/sites/default/files/2025-10/16005_ING%20CIVIL%20EN%20MECANICA.pdf) identifica la misma carrera, código y régimen diurno. Esto demuestra que la ausencia de código en la carga no permite concluir que la carrera carece de postulación centralizada.

La coincidencia de nombre, institución y régimen respalda investigar la variante `I71S1C20J1V1`, pero no demuestra por sí sola la correspondencia exacta entre la variante SIES y la fila DEMRE vigente ni autoriza a incorporar automáticamente sus cifras. Falta contrastar sede, jornada y proceso en los archivos originales de ambas fuentes, revisar el emparejamiento y registrar la corrección correspondiente. El PDF describe 11 semestres en su plan; la ficha auditada informa 12 desde Oferta Académica 2026. Son fuentes de posible vigencia distinta: no se sustituye un valor sin confirmar programa, año y definición.

El [catálogo de resoluciones de la USACH para Admisión 2027](https://registro.usach.cl/index.php?car=1465&ct=catalogo&mt=carrera), consultado el 1 de diciembre de 2026, vincula la carrera y el código 16005 con jornada diurna y un plan de 11 semestres vigente desde enero de 2020. La [nómina preliminar oficial de Admisión 2027](https://acceso.mineduc.cl/wp-content/uploads/2026/06/Nomina_Preliminar2026_FINAL.pdf), p. 84, también identifica el código 16005 en la Región Metropolitana. Estas dos fuentes fortalecen la identificación de la carrera y la discrepancia de duración, pero no sustituyen el cruce por código de variante con la base SIES; la revisión de la oferta definitiva DEMRE se documenta a continuación. La nómina es preliminar; no se trata como oferta definitiva.


**Contraste de oferta definitiva y sitio publicado (1 de diciembre):** la [Oferta Definitiva DEMRE de Admisión 2027, p. 383](https://demre.cl/publicaciones/pdf/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf#page=383) muestra el código 16005, Ingeniería Civil en Mecánica, Región Metropolitana, con 110 vacantes regulares y ponderaciones NEM 25 %, Ranking 25 %, Lectora 10 %, Matemática 1 15 %, Ciencias 10 % y Matemática 2 15 %. Se consultó también la [ficha publicada de la variante](https://agencia-de-enlace.rafajaqued.workers.dev/carreras/universidad-de-santiago-de-chile/ingenieria-civil-en-mecanica-casa-central-santiago-i71s1c20j1v1): todavía indica que la carrera no entra por admisión centralizada y muestra las tres tarjetas sin datos. La evidencia respalda corregir el aviso; el enlace exacto entre el código SIES de la variante y la fila DEMRE sigue requiriendo comprobar la carga original antes de agregar cifras. El PR propone una explicación prudente, pero aún no estaba fusionado ni desplegado al hacer esta consulta.


### Contraste directo de indicadores SIES: USACH

El 1 de diciembre de 2026 se descargó y leyó el [archivo oficial del Buscador de Empleabilidad e Ingresos 2025–2026](https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx). SHA-256: `d55d54ebf7c2cc471ec9d3bd370b4219d0dfa0558771058746cef20ec4a5b474`. En la hoja `Carreras e IES (2025-2026)`, fila 895, código de institución 71 y carrera Ingeniería Civil Mecánica, se contrastaron los valores de la ficha `I71S1C20J1V1`:

| Indicador | Archivo original | Ficha | Resultado |
|---|---:|---:|---|
| Empleabilidad al primer año | 93,203883 % | 93,2 % | Coincide al redondear |
| Duración real | 15,301887 semestres | 15,3 semestres | Coincide al redondear |
| Retención al primer año | 79,545455 % | 79,55 % | Coincide al redondear |
| Continuidad de estudios | 3,6 % | 3,6 % | Coincide |
| Ingreso al cuarto año | Desde $2 millones 500 mil a $3 millones | Mismo tramo | Coincide |

La fuente identifica carrera e institución, no la sede o jornada. Este contraste cubre una ficha y cinco indicadores; no completa la muestra ni valida las comparaciones calculadas. Revisión efectuada con apoyo de Codex, pendiente de revisión independiente.


### Contraste adicional del archivo SIES

En el mismo archivo, hoja `Carreras e IES (2025-2026)`, se buscaron las filas por código institucional, carrera y valores observados. Se compararon empleabilidad al primer año, duración real, retención y continuidad con la tabla anterior, respetando el redondeo de la ficha y sin transformar `s/i` en cero. Las siguientes correspondencias coinciden en los cuatro campos disponibles, incluidas las ausencias:

| Código de variante | Fila SIES |
|---|---:|
| I456S1C17J2V1 | 111 |
| I143S12C15J2V2 | 239 |
| I218S1C176J1V1 | 150 |
| I116S39C22J2V1 | 476 |
| I143S26C114J2V2 | 339 |
| I39S6C180J4V1 | 521 |
| I94S1C207J1V1 | 845 |
| I10S7C31J1V1 | 1484 |
| I143S15C42J1V2 e I143S6C42J2V2 | 396 |
| I39S2C6J2V1 | 1680 |
| I91S2C106J1V1 | 1161 |
| I100S33C272J1V1 | 199 |
| I171S1C26J1V1 | 237 |
| I123S2C50J1V1 | 266 |

Se trata de 15 variantes y 14 filas: las dos sedes de Técnico Deportivo comparten el dato de carrera e institución. Se suma la variante USACH contrastada arriba. Inicialmente no se encontraron las filas con el código 100 de IP INACAP. Tras revisar el [ADR 0038](../decisiones/0038-cifras-sies-de-la-institucion-anterior.md) y la regla de traspaso, se contrastaron las filas 66 y 112 del CFT INACAP (código 430). Los cuatro indicadores y los tramos de ingreso coinciden con las fichas `I100S9C366J1V1` e `I100S41C364J1V1`, respectivamente. Ambas fichas publicadas muestran la nota que identifica el dato del CFT y la asociación del equipo al IP. Se corrige así la clasificación previa como discrepancias; la comprobación de la correspondencia exacta de las variantes de oferta queda sujeta al cruce documentado del ADR.

Este contraste no cubre los tramos de ingreso de estas 15 variantes, las comparaciones calculadas ni las fichas sin cifra; tampoco sustituye una revisión independiente. Valores de referencia tomados de la tabla observada en esta revisión, sin una nueva lectura visual individual para esta etapa.


### Ingresos y comparaciones revisados el 1 de diciembre

Se consultaron las 30 fichas publicadas y se compararon los tramos visibles con la columna M del archivo SIES. Las 18 variantes con empleabilidad se vincularon con las filas 111, 239, 150, 895, 476, 339, 521, 845, 1484, 396 (dos variantes), 1680, 1161, 66, 199, 237, 266 y 112, en el orden de la tabla principal. Los 18 tramos o ausencias coinciden con dichas filas: 13 tramos visibles y 5 valores `s/i`, presentados sin cifra. Las dos filas de CFT INACAP se asocian al IP según ADR 0038 y llevan su nota visible. Esta comprobación del ingreso no sustituye el contraste de la oferta y el cruce por variante.

Para las 15 filas de carrera e institución del apartado anterior, se recalcularon mínimo, mediana y máximo de la empleabilidad al primer año de las demás instituciones que aparecen con la misma carrera genérica en el archivo original. Coincidieron el número de instituciones y los extremos de los 14 grupos con comparación (15 bloques publicados, al repetirse una carrera en dos sedes). Para la fila 150 existe solo otra institución y el sitio no muestra el rango, de acuerdo con el mínimo de dos. Las medianas coinciden con el procedimiento del proyecto. Para la fila 339, las tasas centrales se redondean primero a 58,37 % y 58,62 %; su mediana es 58,495 %, mostrada como 58,5 %. La cifra 58,49 % que resulta al usar las tasas originales sin redondear corresponde a un procedimiento diferente. Las dos variantes de la fila 396 comparten comparación.

Los promedios por área también se recalcularon con todas las tasas numéricas del archivo: Tecnología 75,86 % (59 instituciones), Administración y Comercio 68,75 % (78), Ciencias Sociales 62,04 % (65), Educación 67,01 % (73) y Salud 63,1 % (70). Coinciden con los bloques publicados de esta muestra. Los promedios son simples y no ponderan por número de personas. Las 12 fichas sin empleabilidad se contrastaron por código institucional y carrera genérica, como se detalla abajo. No se encontró una fila con ambas claves exactas en el archivo consultado; esto no descarta otro nombre o una fuente posterior. La segunda pasada del 11 de diciembre y la revisión independiente siguen pendientes.


### Fichas sin indicadores SIES: cruce de claves

El 1 de diciembre se volvió a descargar la [Oferta Académica 2026, SIES](https://www.mifuturo.cl/wp-content/uploads/2026/06/Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx), SHA-256 `6fd87f38d53747752d46ebb1f1bfda532c157297b1f1bc23b267887e46e87d56`. Para las 12 variantes sin empleabilidad se leyó la clave de variante, código institucional y carrera genérica (columnas B, P y L) de la hoja `in`, en las filas indicadas en la primera pasada. Se buscaron las mismas claves de institución y carrera genérica en el Buscador 2025–2026; para IP INACAP se buscó además el código del CFT conforme al ADR 0038.

No se encontró fila con ambas claves en el archivo consultado para: `I913S1C2J1V1`, `I111S6C67J2V1`, `I902S1C26J2V1`, `I84S2C383J1V1`, `I72S1C819J1V1`, `I906S1C20J1V1`, `I895S1C9J1V1`, `I86S5C62J1V1`, `I84S1C485J1V1`, `I100S29C21J1V1`, `I117S1C45J4V1` e `I77S1C76J1V1`. La ausencia de coincidencia exacta respalda no publicar esas cifras bajo el criterio de cruce usado; no prueba inexistencia de cifras bajo otra denominación. Se comprobó en las 12 fichas publicadas que el ingreso figura sin cifra; la tabla anterior registra asimismo la ausencia de los cuatro indicadores.

La segunda pasada y la revisión por otra persona aún son necesarias. El resultado no certifica la totalidad de las fichas del catálogo.

## Pendientes para cerrar C12

- Contrastar los restantes indicadores y comparaciones con los archivos oficiales originales y registrar ubicación, valor, período y revisor.
- Resolver el cruce de admisión señalado y comprobar las etiquetas corregidas en producción.
- Ejecutar la segunda pasada del 11 de diciembre, con selección que cubra todo el listado.
- Mantener I-OE1a pendiente hasta completar el contraste y resolver los hallazgos.
