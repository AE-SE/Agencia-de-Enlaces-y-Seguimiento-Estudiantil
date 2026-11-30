# 0024 — El Puntaje Ranking se ingresa manualmente en el simulador

Fecha: 2026-11-07 · Estado: aceptada (2026-11-09, por el líder, tras [revisión legal](../revision-legal-adr-pendientes.md))

> Renumerado el 2026-11-10: se publicó como 0018, número que ya usaba el ADR de planificación de oferta.

## Contexto

El simulador de puntaje necesita el Puntaje Ranking de cada estudiante. El DEMRE
lo calcula a partir del promedio de notas de cada nivel de enseñanza media
comparado con una población de referencia (los estudiantes del mismo colegio en
las tres generaciones anteriores). Según la [página oficial del DEMRE sobre el
Puntaje Ranking](https://demre.cl/paes/factores-seleccion/puntaje-ranking)
(consultada el 2026-11-07), la fórmula es:

- Si el promedio del estudiante (NEM) es menor o igual al promedio de la población (PROM), su ranking de ese nivel es igual a su NEM.
- Si el NEM es mayor o igual al máximo de la población (MAX), el ranking de ese nivel es 1000.
- En los demás casos: `R = PROM + (NEM − PROM) · (1000 − PROM) / (MAX − PROM)`.
- El Puntaje Ranking final es `(R1 + R2 + R3 + R4) / 4`.

Calcularlo en la aplicación exige tres cosas que no tenemos:

1. Los valores PROM y MAX de la población de referencia de cada colegio. El DEMRE los calcula, pero no los publica por colegio en una fuente que podamos citar ni descargar.
2. Una implementación de la fórmula que coincida con el documento oficial. La que se escribió en el PR 61 usa otra expresión en el tramo intermedio y no reproduce el ejemplo del documento.
3. Una respuesta clara sobre qué fórmula aplica a la Admisión 2027. La página oficial describe la fórmula vigente y anuncia un nuevo ranking, que las noticias ubican en el Proceso de Admisión 2028.

Sin esos tres puntos, cualquier valor calculado podría estar mal y el estudiante tomaría decisiones con un número que no es el oficial. AGENTS.md (sección 2.1) pide no publicar lo que no se puede verificar en una fuente oficial.

### Citas de Acceso Mineduc pendientes de verificar

Acceso Mineduc publica documentos que describen una fórmula del Puntaje Ranking vigente hasta la Admisión 2027 y un
ejemplo con cifras. Se anotan aquí para no perderlos, pero **ninguna de estas citas está verificada**: los PDF de
`acceso.mineduc.cl` devolvían un aviso de mantenimiento el 15 y el 17-nov-2026. AGENTS.md (sección 2.1) pide no
publicar lo que no se puede verificar en una fuente oficial.

TODO(fuente): para cada cita, abrir el documento y anotar la página y la sección exactas.

- Fórmula vigente hasta la Admisión 2027 (con Promedio Acumulado, Promedio Histórico, Promedio Máximo Histórico y
  Puntaje NEM equivalente): «Acta de la sesión N.º 75 del Comité Técnico de Acceso» (10-sep-2025), anexo N.º 4,
  sección 2.1, páginas 53 a 55, según la atribución recibida. La misma fuente situaría la fórmula por niveles R1 a R4
  en la Admisión 2028 (sección 2.2, páginas 55 a 59).
  https://acceso.mineduc.cl/wp-content/uploads/2025/10/Acta-sesion-N%C2%B075-10-de-septiembre-del-2025.pdf
- Ejemplo con PA 6,33, PH 6,00, PMH 6,86 y PNHist 715 (conversión de PH 6,00 para enseñanza técnico-profesional), que
  da aproximadamente 824: «Instrumentos de acceso, especificaciones y procedimientos», Admisión 2023, sección 1.2,
  página 9; y «Instrumentos de acceso», Admisión 2027 (marzo de 2027).
  https://acceso.mineduc.cl/wp-content/uploads/2022/06/2.-INSTRUMENTOS-ACCESO-ADM-2023.pdf
  https://acceso.mineduc.cl/wp-content/uploads/2026/03/INSTRUMENTOS-ACCESO-MARZO-2027.pdf

Lo que sí se comprobó: la aritmética del ejemplo. Con `m = (1000 − 715) / (6,86 − 6,00)` y `b = 1000 − m × 6,86`,
`b + m × 6,33 = 824,36…`. Esto verifica la cuenta, no que las cifras de entrada estén en el documento citado.

## Opciones evaluadas

### Opción A — Calcular el Puntaje Ranking en la aplicación
- Pros: la experiencia es automática y no depende de que el estudiante conozca su número.
- Contras: exige datos de referencia que no tenemos y una fórmula verificada. Hoy ninguno de los dos está resuelto.

### Opción B — El estudiante ingresa su Puntaje Ranking
- Pros: usa el número oficial que el estudiante ya recibió. No necesita fórmulas ni datos de colegios. Es verificable.
- Contras: el estudiante tiene que saber su número, y un error al escribirlo afecta el resultado. Se mitiga con validación de rango (100 a 1000) y con una explicación de dónde encontrarlo.

### Opción C — Calcular con PROM y MAX que ingresa el estudiante
- Pros: sirve a quien tiene esos valores.
- Contras: casi nadie los tiene. Agrega complejidad sin resolver la falta de datos oficiales.

## Decisión

Para la primera versión del simulador se elige la **opción B**. La aplicación no calcula el Puntaje Ranking. Se ingresa como dato del estudiante, validado entre 100 y 1000.

## Justificación

- Evita publicar un valor que no es el oficial, en línea con AGENTS.md 2.1.
- La fórmula de la página del DEMRE está verificada, pero la implementación del PR 61 no la reproduce. Corregirla no basta: faltan los datos de referencia.
- El ranking es un dato que el estudiante ya tiene. Ingresarlo no pide datos personales adicionales (RUN, contraseña o datos del colegio).

## Consecuencias

- El simulador muestra el Puntaje Ranking como «el que ingresaste», nunca como un valor calculado por la plataforma.
- Hay que explicar en la interfaz, en lenguaje claro, dónde encontrar el puntaje y que la plataforma no lo calcula.
- El ponderado sí se calcula en la aplicación, porque usa ponderaciones oficiales cargadas desde el DEMRE y no depende de los datos de colegios.
- Cuando el DEMRE publique los datos de referencia por colegio, o cuando el nuevo ranking entre en vigencia, este ADR debe revisarse. Ese cambio se decide en un ADR nuevo.
- El PR 61 deja de implementar el cálculo del ranking y mantiene solo la validación del valor ingresado y el cálculo del ponderado.

## Actualización del 26 de noviembre de 2026

El texto anterior se conserva como registro de la decisión aceptada y de las verificaciones pendientes en esa fecha. Esta actualización incorpora las fuentes contrastadas después; la decisión de ingresar el puntaje oficial y validar su rango se mantiene.

Consulta inicial del 26 de noviembre de 2026; contraste complementario del 27 de noviembre.

- [Acta de la sesión N.º 75 del Comité Técnico de Acceso](https://acceso.mineduc.cl/wp-content/uploads/2025/10/Acta-sesion-N%C2%B075-10-de-septiembre-del-2025.pdf) (10 de septiembre de 2025), anexo 4, sección 2.1, páginas 53 a 55. Para toda la enseñanza media en un mismo establecimiento, la fórmula está en la letra a), página 54. El Puntaje Ranking iguala al Puntaje NEM cuando el Promedio Acumulado (PA) no supera el Promedio Histórico (PH). Si el PA supera el PH y no supera el Promedio Máximo Histórico (PMH), se usa `b + m × PA`, con `m = (1000 − PNHist) / (PMH − PH)` y `b = 1000 − m × PMH`. PNHist es el puntaje NEM que corresponde al PH. Por encima del PMH se asignan 1.000 puntos.
- [Instrumentos de acceso, especificaciones y procedimientos, Admisión 2027](https://acceso.mineduc.cl/wp-content/uploads/2026/03/INSTRUMENTOS-ACCESO-MARZO-2027.pdf), sección 1.2, apartado I.b. El ejemplo oficial usa PA 6,33, PH 6,00, PMH 6,86 y PNHist 715 para una persona egresada de enseñanza técnico-profesional. El resultado es aproximadamente 824 puntos. La prueba del proyecto comprueba que el validador acepte ese valor.
- **Vigencia de los métodos.** El anexo 4 del Acta N.º 75 separa «Puntaje Ranking hasta el proceso de admisión 2027» (§ 2.1, p. 53) de «Puntaje Ranking desde el proceso de admisión 2028» (§ 2.2, p. 56). El § 2.2 establece el promedio simple de cuatro puntajes, uno por curso. La [Resolución Exenta N.º 10.886](https://www.diariooficial.interior.gob.cl/publicaciones/2025/10/24/44283/01/2713340.pdf), publicada el 24 de octubre de 2025, recoge la misma distinción en su artículo primero, números 3 a 5 (consulta del 27 de noviembre de 2026).
- **Discrepancia en las páginas de ayuda.** La [página general del DEMRE](https://demre.cl/paes/factores-seleccion/puntaje-ranking) explica un promedio de cuatro rankings y lo ilustra con una persona que cursa 4.º medio en 2026. Las [preguntas frecuentes del Nuevo Ranking](https://demre.cl/mesa-de-ayuda/preguntas-frecuentes-nuevo-ranking) indican que se mantienen las poblaciones de referencia y que, desde la Admisión 2028, el puntaje deja de funcionar como un bono al NEM y va de 458 a 1.000 puntos. La discrepancia se conserva en este registro. La pregunta frecuente de la Agencia indica usar en el simulador el Puntaje Ranking que entrega el DEMRE junto con los resultados (consulta del 27 de noviembre de 2026).

La prueba automatizada solo comprueba que el validador acepte 824, el resultado del ejemplo oficial. No implementa ni verifica la fórmula del Puntaje Ranking.
