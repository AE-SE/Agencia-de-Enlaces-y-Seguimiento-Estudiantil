# Pendientes del Entregable Parte II

Estado al 13 de diciembre de 2026 (noche), después de cerrar 18 marcas de Rafael y las 14 de la encuesta. Documento interno del equipo: no se entrega.

Quedan **73 datos pendientes** en [`Entregable_Parte_II.md`](Entregable_Parte_II.md). El archivo tiene 77 marcas `[COMPLETAR]`, pero 4 solo explican qué significa la marca. Aquí no van números de línea, porque cambian con cada edición: para ubicar una marca, busca la sección y el texto de la columna «Qué falta».

| Responsable | Marcas | Plazo y encargo |
|---|---|---|
| Alejandro Tapia | 25 | PR al lunes 14-dic, 18:00 ([issue 421](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/421)) |
| Cristóbal Rojas | 24 | PR al lunes 14-dic, 18:00 ([issue 422](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/422)) |
| Alejandro y Cristóbal | 1 | Igual que arriba |
| Rafael Jaque | 23 | Antes del jueves 17-dic, el último día en que se fusiona |

## Alejandro Tapia (25)

Las 14 marcas de la encuesta EAEC (10.5, Tabla 10.9a, y 12.1.1) se cerraron el 13-dic con «no obtenido: la solicitud no se envió; la encuesta no se aplicó», por encargo del líder. La tabla de cambios de 10.8 (Tabla 10.10a) la armó Claude el 13-dic con los hallazgos y los PR.

| Sección | Qué falta | Marcas |
|---|---|---|
| 10.5, Tabla 10.9b, y 12.1.1 «Entrevistas» | Entrevistas hechas por perfil, temas que se repiten, hallazgo y requerimientos que cambiaron (o «ninguno») | 13 |
| 12.4, 13.12 y 13.13 (RNF-20) | Prueba manual en Firefox y Safari | 3 |
| 13.12 (RNF-02) | Lector de pantalla: TalkBack o NVDA | 1 |
| 13.13 (RNF-01 y RNF-07) | Teléfono físico a 360 px, con el modelo; pestaña Red de Firefox en una ficha | 2 |
| 13.16 | Capturas con fecha visible (portada, ficha, comparador y `/meta`) y video de demostración con código QR | 1 |
| 13.18 | Manual de usuario con las capturas de 13.16; prueba del manual de instalación en un computador limpio | 2 |
| 12.16 | Consentimiento de la medición: cuánto tiempo se guarda y qué datos tiene | 1 |
| 8.2.2 | Sus horas reales | 1 |
| 13.8 | Correr `npm test` y anotar la fecha, el commit y el resultado. Tiene que hacerlo una persona distinta de quien escribió las pruebas: Cristóbal escribió las del puntaje ponderado (PR 61, 336 y 388), y por eso se asignó a Alejandro (decisión del líder, 13-dic) | 1 |

## Cristóbal Rojas (24)

| Sección | Qué falta | Marcas |
|---|---|---|
| 9.3.4, tabla del cuadro de mando, fila K4 (L1 a L4) | Vigencia de los datos: comparar cada conjunto cargado con la publicación oficial vigente | 4 |
| 9.7 (K4) | Lectura de K4 con el registro de cargas | 2 |
| 11.3 («Directos no monetarios») y 11.7 («Eficacia») | Resultado de K4 | 2 |
| 13.12 (RF-54) | Huellas SHA-256, una por carga (su PR #380 va en esa línea) | 1 |
| 12.5 (RL-09) | Respuesta escrita del SIES, o cuándo y por qué medio se le escribió | 1 |
| 13.17, fila «Retención» | Dónde queda una copia compartida de los originales y por cuánto tiempo | 1 |
| 8.2.2 | Sus horas reales | 1 |
| 9.3.4 (K1, L1 y L2, y el párrafo de K1), Anexo 9.B, 12.7, 12.9 y 13.6 (K1) | Captura fechada del tablero Kanban con la fecha planificada y la de cierre de cada tarea, y del historial de pull requests. Una sola captura cierra las ocho marcas (decisión del líder, 13-dic) | 8 |
| Anexo 9.A | Transcribir el registro de supervisión completo (la Tabla 9.5 trae un extracto de 12 entradas) | 1 |
| 11.8 | Confirmar el acuerdo de difusión con quienes egresan | 1 |
| 12.16 | Procedimiento para pedir los consentimientos | 1 |
| 13.12 (RF-25) | El resultado de T2, si incluye el puntaje ponderado | 1 |

**Alejandro y Cristóbal juntos (1):** la autoevaluación final (9.9).

## Rafael Jaque (23)

El 13-dic se cerraron 18 con datos del repositorio y respuestas del líder: docente tutor, quién presenta cada lámina, funciones nuevas, aporte de los socios ($30.000 cada uno), informe de muestra «no ejecutado», RL-12 como pendiente de 2027, la fila de RL-02, RL-09 y RL-12 en 13.12, el registro del anunciante, la documentación del código, el resultado por criterio del acta y la marca personal de cada integrante.

| Sección | Qué falta | Marcas |
|---|---|---|
| 8.2.2, 8.5.1, 11.2.2, 11.4 y 11.7 («Eficiencia») | Horas reales: las suyas y las del total del equipo, su costo en pesos (× $13.120) y la eficiencia por participante. Necesitan también las horas de Alejandro y Cristóbal | 9 |
| 12.9 | Registro de reuniones (va en la misma marca que la captura del tablero de Cristóbal, que la cuenta) | — |
| 10.11 | Pitch: fecha y medio de envío del guion y tiempo real de cada bloque en el ensayo. El guion para enviar y la hoja de ensayo están en [`pitch/`](pitch/) (13-dic) | 7 |
| 11.11 | Tiempo ensayado por lámina (la hoja de ensayo de [`pitch/`](pitch/) trae la tabla) | 1 |
| 13.14 | Acta de aceptación: fecha y sede de la sesión de cierre, observaciones, declaración y firma de la contraparte | 4 |
| Anexo 10.A | Constancia de los consentimientos: cuántos formularios firmados hay y dónde se guardan, sin datos que permitan relacionarlos con las sesiones. Los guarda quien aplicó las sesiones (Alejandro, con Cristóbal) | 1 |
| 12.5 (RL-02) | Canal de contacto de `/privacidad`: tiene que ser un correo que alguien revise, no uno inventado; la validación legal es de 2027 | 1 |

## Prioridades

1. **Lo que más rinde.** Las horas reales. No hubo registro de horas en un tablero accesible: cada integrante las reconstruye con [`calendario-actividad.md`](calendario-actividad.md) y el informe las declara como reconstruidas. Las horas reales: 9 marcas de Rafael, más la de cada integrante en 8.2.2, dependen de las horas de los tres.

## Cómo volver a contar

Cuenta las marcas sobre `main` y resta las 4 que solo explican la notación (introducción del documento, inicio de los capítulos 9, 12 y 13):

```
git fetch origin
git show origin/main:docs/entregable/Entregable_Parte_II.md | grep -o "\[COMPLETAR" | wc -l
```
