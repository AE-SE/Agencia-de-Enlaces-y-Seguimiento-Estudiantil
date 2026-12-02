# 0041 — Carreras sin estudiantes nuevos

Fecha: 2026-12-02 · Estado: aceptada (2026-12-02, por el líder) · Relacionado: [ADR 0014](0014-esquema-de-los-datos-oficiales.md), [ADR 0039](0039-periodo-vigente-de-los-datos.md), [AGENTS.md 2.1](../../AGENTS.md), [`docs/datos/carga-lotes.md`](../datos/carga-lotes.md)

## Contexto

La base de matrícula 2026 de Mineduc trae una columna de vigencia con dos valores: «VIGENTE CON ALUMNOS NUEVOS» y «VIGENTE SIN ALUMNOS NUEVOS». La carga la lee (`oferta_vigencia` en `datos/procesados/carga.csv`) pero no la guarda: el diccionario de datos lo dejaba pendiente («Decidir si se guardan modalidad, vigencia y código DEMRE»).

La revisión del PR 379 (2-dic) encontró una variante de la Universidad de Santiago sin código DEMRE que el sitio presentaba como de ingreso directo. Es la V1 de Ingeniería Civil en Mecánica (`I71S1C20J1V1`), «vigente sin alumnos nuevos»; la V2 (`I71S1C20J1V2`) es la que tiene el código 16005. Conteo en `datos/procesados/oferta.csv`, la misma base de las 11.364 variantes de producción:

| Grupo | Variantes |
|---|---|
| Vigentes sin alumnos nuevos | 2.722 (24 %) |
| · de universidades | 1.267 |
| · de institutos profesionales | 1.211 |
| · de centros de formación técnica | 244 |
| Vigentes sin alumnos nuevos con código DEMRE | 0 |

Las 2.722 tienen matrícula en 2026 (quienes ya la cursan). Hoy aparecen en el explorador, el comparador, el simulador, la hoja y las alternativas como si se pudiera postular, y las de universidades con oferta DEMRE se leen como «se ingresa directamente en la institución».

`TODO(fuente)`: la definición oficial de la vigencia está en el diccionario que viene dentro de `Matricula-Ed-Superior-2026.rar` (`datos/registro_descargas.md`). No se leyó para esta decisión: el archivo no está en local. Por eso el sitio cita la etiqueta oficial y no la interpreta.

## Opciones evaluadas

- **A. Sacarlas de la carga.** Pros: el cambio más chico; nada que filtrar. Contras: las metas y preferencias guardadas en dispositivos que apuntan a esas fichas dan «no encontrada»; se pierde el dato para informes; la cifra de 11.364 variantes cambia en los documentos; un instituto que reabra en 2027 desaparece hasta la próxima carga.
- **B. Guardar la vigencia, ocultarlas de las búsquedas y rotular la ficha (elegida).** Pros: ninguna ficha deja de existir; la persona no las encuentra al buscar, pero si llega por un enlace o una meta guardada ve por qué no puede postular. Contras: una migración, un lote nuevo y un filtro en dos consultas.
- **C. Mostrarlas en las búsquedas con un rótulo.** Pros: no se oculta nada. Contras: un cuarto de los resultados serían carreras a las que no se puede entrar; ensucia la comparación, que es la tarea principal del sitio.

## Decisión

Opción B.

1. **Migración**: `programa_variante.recibe_estudiantes_nuevos boolean`, nula por defecto. `true` si la vigencia es «VIGENTE CON ALUMNOS NUEVOS», `false` si es «VIGENTE SIN ALUMNOS NUEVOS», nula si no se conoce. La vista `variante_busqueda` se vuelve a crear para que la incluya (expande `v.*` al crearse).
2. **Lote 16** (`datos/procesados/lotes/16_vigencia.sql`): llena la columna por código SIES desde `carga.csv`; una vigencia vacía la deja nula aunque una carga anterior la hubiera marcado. El generador se detiene ante un valor de vigencia distinto de los dos conocidos.
3. **Búsquedas**: `parametrosBusqueda` y las dos consultas de `candidatasAlternativas` filtran `recibe_estudiantes_nuevos=not.is.false`. Una variante con valor nulo se sigue mostrando: no se oculta lo que no se sabe.
4. **Ficha**: con `false`, un aviso arriba de las tarjetas (tipo «Atención», color de alerta: impide la meta de postular, como un plazo vencido) cita la etiqueta de Mineduc, con la fuente, URL y fecha de la matrícula del lote 15 (misma base y misma descarga), e invita a preguntar en la institución por 2027. Las tarjetas que hoy dicen «se ingresa directamente en la institución» dicen en cambio que no tuvo admisión de estudiantes nuevos en 2026.

## Justificación

Ocultar en la búsqueda evita que la persona compare carreras a las que no puede entrar; mantener la ficha evita romper lo que ya guardó en su dispositivo. El filtro `not.is.false` permite publicar la migración y el código antes de cargar el lote sin ocultar nada por error. Para las universidades con oferta DEMRE, la oferta definitiva de la Admisión 2027 confirma que ninguna de estas variantes entra por la Prueba de Acceso a la Educación Superior (PAES). Para institutos y centros de formación técnica, la vigencia de 2026 es la mejor señal oficial disponible, y por eso el aviso pide confirmar con la institución.

## Consecuencias

- **Orden de publicación**: primero la migración, después el código (el filtro falla si la columna no existe, como en los ADR 0038 y 0039), y al final el lote 16.
- **Conteos**: el explorador sin filtros mostrará unas 8.642 variantes, no 11.364. Las 11.364 siguen en la base.
- **No cubierto**: el comparador, la hoja y el simulador abiertos por código y la meta guardada no muestran el aviso; solo la ficha. El mapa por región (`datos/mapa/generar_mapa.py`) y el conteo de programas de ocupaciones (`ocupacion_area.csv`) se generan desde `oferta.csv` sin mirar la vigencia: una carrera que solo tenga variantes sin estudiantes nuevos puede salir en el mapa y la búsqueda a la que lleva no la mostrará. Si aparecen en la medición con personas, se agrega.
- **Próxima carga**: la vigencia es un dato de cada matrícula anual. Al cargar la matrícula 2027 se regenera el lote 16 con la nueva.
