# Pendientes del Entregable Parte II

Estado al 14 de diciembre de 2026, después del PR 497 (horas de Cristóbal, autoevaluación final y anexos 9.A y 9.B reconstruidos) y de cerrar 18 marcas de Rafael, las 14 de la encuesta y las 14 de entrevistas y horas de Alejandro (PR 479). El PR 487 documenta además las pruebas de Firefox, TalkBack, teléfono físico y red, y las capturas de despliegue. Documento interno del equipo: no se entrega.

Quedan **26 datos pendientes** en [`Entregable_Parte_II.md`](Entregable_Parte_II.md). El archivo tiene 30 marcas `[COMPLETAR]`, pero 4 solo explican qué significa la marca. Aquí no van números de línea, porque cambian con cada edición: para ubicar una marca, busca la sección y el texto de la columna «Qué falta».

| Responsable | Marcas | Plazo y encargo |
|---|---|---|
| Alejandro Tapia | 1 | PR al lunes 14-dic, 18:00 ([issue 421](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/421)) |
| Cristóbal Rojas | 14 | PR al lunes 14-dic, 18:00 ([issue 422](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/422)) |
| Alejandro y Cristóbal | 0 | Autoevaluación final incorporada en 9.9 (PR 497) |
| Rafael Jaque | 11 | Antes del jueves 17-dic, el último día en que se fusiona |

## Alejandro Tapia (1)

Las 14 marcas de la encuesta EAEC (10.5, Tabla 10.9a, y 12.1.1) se cerraron el 13-dic con «no obtenido: la solicitud no se envió; la encuesta no se aplicó», por encargo del líder. La tabla de cambios de 10.8 (Tabla 10.10a) la armó Claude el 13-dic con los hallazgos y los PR.

| Sección | Qué falta | Marcas |
|---|---|---|
| 13.18 | Acreditar la prueba del manual de instalación sin ayuda; la instalación local ya se probó con ayuda | 1 |

## Cristóbal Rojas (14)

El 13-dic se cerraron 9, por encargo del líder: la lectura de K4 del 13-dic (88 %, 7 de 8 conjuntos vigentes; la empleabilidad del SIES 2025–2026 ya tiene reemplazo) en 9.3.4, 9.7, 11.3 y 11.7, y la fila RF-25 de 13.12.

| Sección | Qué falta | Marcas |
|---|---|---|
| 13.12 (RF-54) | Huellas SHA-256, una por carga (su PR #380 va en esa línea) | 1 |
| 12.5 (RL-09) | Respuesta escrita del SIES, o cuándo y por qué medio se le escribió | 1 |
| 13.17, fila «Retención» | Dónde queda una copia compartida de los originales y por cuánto tiempo | 1 |
| 9.3.4 (K1, L1 y L2, y el párrafo de K1), Anexo 9.B, 12.7, 12.9 y 13.6 (K1) | Captura fechada del tablero Kanban con la fecha planificada y la de cierre de cada tarea, y del historial de pull requests. Una sola captura cierra las ocho marcas (decisión del líder, 13-dic) | 8 |
| Anexo 9.A | Contrastar la reconstrucción del Anexo 9.A (Tablas 9.5 y 9.23) con el registro original y agregar lo que falte | 1 |
| 12.16 (Tabla 12.34) | Cómo pide una persona participante que se borren sus datos de la medición antes del 2-ene: a quién, por qué medio y en qué plazo. No es el acceso del equipo ni del docente a las hojas | 1 |
| 11.8 | Confirmar el acuerdo de difusión con quienes egresan | 1 |

**Alejandro y Cristóbal:** la autoevaluación final quedó en 9.9.

## Rafael Jaque (11)

El 13-dic se cerraron 18 con datos del repositorio y respuestas del líder: docente tutor, quién presenta cada lámina, funciones nuevas, aporte de los socios ($30.000 cada uno), informe de muestra «no ejecutado», RL-12 como pendiente de 2027, la fila de RL-02, RL-09 y RL-12 en 13.12, el registro del anunciante, la documentación del código, el resultado por criterio del acta y la marca personal de cada integrante. También se cerraron sus horas en 8.2.2: 212 reconstruidas (tiempo activo en Claude Code en el sitio y los videos, más 15 horas por semana fuera de la herramienta, por decisión del líder).

| Sección | Qué falta | Marcas |
|---|---|---|
| 11.4 | Decidir si se informa el costo por participante y por hora de sesión; la estimación de horas del equipo no distingue horas de sesión | 1 |
| 10.11 | Pitch: fecha y medio de envío del guion y tiempo real de cada bloque en el ensayo. El guion para enviar y la hoja de ensayo están en [`pitch/`](pitch/) (13-dic) | 7 |
| 11.11 | Tiempo ensayado por lámina (la hoja de ensayo de [`pitch/`](pitch/) trae la tabla) | 1 |
| Anexo 10.A | Constancia de los consentimientos: cuántos formularios firmados hay y dónde se guardan, sin datos que permitan relacionarlos con las sesiones. Los guarda quien aplicó las sesiones (Alejandro, con Cristóbal) | 1 |
| 12.5 (RL-02) | Canal de contacto de `/privacidad`: tiene que ser un correo que alguien revise, no uno inventado; la validación legal es de 2027 | 1 |

## Prioridades

1. **Horas estimadas.** Se incorporaron las 120 horas estimadas por Cristóbal, que informó Alejandro; junto a las de Rafael (212) y Alejandro (93), suman 425. No hubo registro cronometrado. Queda por decidir si se informa la eficiencia por participante y por hora de sesión.

## Cómo volver a contar

Cuenta las marcas sobre `main` y resta las 4 que solo explican la notación (introducción del documento, inicio de los capítulos 9, 12 y 13):

```
git fetch origin
git show origin/main:docs/entregable/Entregable_Parte_II.md | grep -o "\[COMPLETAR" | wc -l
```
