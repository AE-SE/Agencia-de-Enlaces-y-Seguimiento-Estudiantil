# Contraste parcial de fuentes para el issue 422

Fecha de consulta: 11 de diciembre de 2026. Responsable de la preparación: Cristóbal Rojas, con apoyo de Codex. Estado: **revisión parcial**, pendiente de comprobación de la versión cargada y de revisión independiente.

## Fuentes y cifras contrastadas

| Elemento | Comprobación | Resultado y límite |
|---|---|---|
| Matrícula de educación superior | [Catálogo de Datos Abiertos Mineduc](https://datosabiertos.mineduc.cl/matricula-en-educacion-superior/), consultado el 11-dic-2026 | El catálogo muestra una base de 2026 como año más reciente. El registro de descargas identifica un archivo de matrícula 2026; el catálogo consultado no demuestra que los bytes descargados entonces sean los mismos que hoy ni que sean los cargados en producción. No se certifica K4. |
| Oferta académica | [Catálogo SIES de oferta](https://www.mifuturo.cl/bases-de-datos-de-oferta-academica/), consultado el 11-dic-2026 | El catálogo identifica la oferta de 2026. El registro menciona el archivo de oferta 2026; falta probar identidad de la versión efectivamente cargada y descartar una revisión posterior del archivo dentro del mismo año. |
| Oferta definitiva DEMRE | [PDF oficial de Admisión 2027](https://demre.cl/publicaciones/pdf/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf), consultado el 11-dic-2026 | El documento está disponible y se identifica como oferta definitiva de Admisión 2027. Su disponibilidad no prueba por sí sola que no existan rectificaciones posteriores ni identifica los bytes cargados en producción. |
| PAES Regular 2026 | [Mineduc, balance del 30-jul-2026](https://biobio.mineduc.cl/2026/07/30/paes-regular-2026-supera-los-300-mil-inscritos/), consulta del 11-dic-2026 | El balance informa 300.678 personas inscritas y 26,1 % de promociones anteriores; lo califica de preliminar. No equivale a personas que efectivamente rindieron la prueba ni a audiencia del sitio. |
| FUAS 2027 | [Portal de postulación del Mineduc](https://postulacion.beneficiosestudiantiles.cl/fuas/), consulta del 11-dic-2026 | La página identifica el 17-dic-2026 como **información de nivel socioeconómico**, no como asignación definitiva. En la lectura del portal apareció la preselección el 14-ene-2027; otra versión indexada de la misma página indicó el 15-ene. Debe resolverse la discrepancia con Mineduc antes de cambiar el hito. El portal consultado no precisa las fechas del segundo período. |

## Huella de una copia local del PDF DEMRE

El archivo local denominado `k4-demre-2027.pdf` dio, el 11-dic-2026, SHA-256:

`cb272c0bdad3b352278a89e107f3f8eec712e7740cd0cbf7d005830f42d4b355`

Coincide con el prefijo y sufijo de la descarga del 24-nov registrados en `datos/registro_descargas.md`. Esta coincidencia parcial no prueba que los archivos sean idénticos ni que esta copia sea el archivo cargado. El PR #380 ya registra la huella completa y requiere revisión con el original y con la versión publicada.

## K4 y pendientes

No se calcula K4 global: falta fijar el inventario completo de conjuntos publicados, identificar la versión de cada carga y contrastar todas las fuentes aplicables. Una página de catálogo o una huella de una descarga posterior no certifica por sí sola la carga de producción. Se sigue el procedimiento de [actualización mensual](actualizacion-mensual.md), incluido el registro de los conjuntos no comprobados.

Quedan por verificar empleabilidad e ingresos, beneficios, cortes, eventuales rectificaciones DEMRE, correspondencia de los archivos de oferta y matrícula con producción, cifras SIES y CASEN, estadísticas SII y el conteo de variantes de la base. También faltan revisión independiente, horas del tablero, acuerdo de conservación compartida y confirmación actual sobre los contactos a SIES y a autores de la EAEC. El comentario del [issue #331](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/331) del 30-nov registró que ambas consultas estaban pendientes; no acredita su situación al 11-dic.
