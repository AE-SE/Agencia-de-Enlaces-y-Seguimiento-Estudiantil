# Pendientes del Entregable Parte II

Estado al 13 de diciembre de 2026, contado sobre `main` (`34047d9`). Documento interno del equipo: no se entrega.

Quedan **106 datos pendientes** en [`Entregable_Parte_II.md`](Entregable_Parte_II.md). El archivo tiene 110 marcas `[COMPLETAR]`, pero 4 solo explican qué significa la marca. Aquí no van números de línea, porque cambian con cada edición: para ubicar una marca, busca la sección y el texto de la columna «Qué falta».

| Responsable | Marcas | Plazo y encargo |
|---|---|---|
| Alejandro Tapia | 42 | PR al lunes 14-dic, 18:00 ([issue 421](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/421)) |
| Cristóbal Rojas | 12 | PR al lunes 14-dic, 18:00 ([issue 422](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/issues/422)) |
| Alejandro y Cristóbal | 1 | Igual que arriba |
| Rafael Jaque | 46 | Antes del jueves 17-dic, el último día en que se fusiona |
| Sin responsable escrito | 5 | Lo asigna el líder |

## Alejandro Tapia (42)

| Sección | Qué falta | Marcas |
|---|---|---|
| 10.5, Tabla 10.9a, y 12.1.1 «Encuesta» | Encuesta EAEC. El permiso de los autores no se pidió (el correo no se envió, confirmado por el líder el 13-dic), así que se cierra con «no obtenido: la solicitud no se envió; la encuesta no se aplicó» y «—» | 14 |
| 10.5, Tabla 10.9b, y 12.1.1 «Entrevistas» | Entrevistas hechas por perfil, temas que se repiten, hallazgo y requerimientos que cambiaron (o «ninguno») | 13 |
| 10.8, «Cambios hechos a partir de los hallazgos» | Tabla con gravedad, problema observado, cambio, rama o PR y estado | 1 |
| 12.4, 13.12 y 13.13 (RNF-20) | Prueba manual en Firefox y Safari | 3 |
| 13.12 (RNF-02) | Lector de pantalla: TalkBack o NVDA | 1 |
| 13.13 (RNF-01 y RNF-07) | Teléfono físico a 360 px, con el modelo; pestaña Red de Firefox en una ficha | 2 |
| 13.16 | Capturas con fecha visible (portada, ficha, comparador y `/meta`) y video de demostración con código QR | 1 |
| 13.18 | Manual de usuario con las capturas de 13.16; prueba del manual de instalación en un computador limpio | 2 |
| 12.16 | Consentimiento de la medición: cuánto tiempo se guarda y qué datos tiene | 1 |
| 8.2.2 | Sus horas reales | 1 |
| 9.3.4 (K1), Anexo 9.B y 13.6 (K1) | Captura fechada del tablero (ver «Por decidir») | 3 |

## Cristóbal Rojas (12)

| Sección | Qué falta | Marcas |
|---|---|---|
| 9.3.4, tabla del cuadro de mando, fila K4 (L1 a L4) | Vigencia de los datos: comparar cada conjunto cargado con la publicación oficial vigente | 4 |
| 9.7 (K4) | Lectura de K4 con el registro de cargas | 2 |
| 11.3 («Directos no monetarios») y 11.7 («Eficacia») | Resultado de K4 | 2 |
| 13.12 (RF-54) | Huellas SHA-256, una por carga (su PR #380 va en esa línea) | 1 |
| 12.5 (RL-09) | Respuesta escrita del SIES, o cuándo y por qué medio se le escribió | 1 |
| 13.17, fila «Retención» | Dónde queda una copia compartida de los originales y por cuánto tiempo | 1 |
| 8.2.2 | Sus horas reales | 1 |

**Alejandro y Cristóbal juntos (1):** la autoevaluación final (9.9).

## Rafael Jaque (46)

| Sección | Qué falta | Marcas |
|---|---|---|
| 8.2.2, 8.5.1, 11.2.2, 11.4 y 11.7 («Eficiencia») | Horas reales: las suyas y las del total del equipo, su costo en pesos (× $13.120) y la eficiencia por participante. Necesitan también las horas de Alejandro y Cristóbal | 11 |
| 9.3.4 (K1, L1 y L2), 12.7 y 12.9 | Captura del tablero con fechas y registro de reuniones (ver «Por decidir») | 5 |
| 10.11 | Pitch: fecha y medio de envío del guion, y tiempo real de cada bloque en el ensayo | 7 |
| 11.11 | Resumen ejecutivo: escuela y marca personal, quién presenta cada lámina y tiempo ensayado por lámina | 9 |
| 13.14 | Acta de aceptación: fecha y sede de la sesión de cierre, resultado por criterio, observaciones, declaración y firma de la contraparte | 5 |
| 10.10.2 | Docente tutor: nombre y cargo | 1 |
| Anexo 10.A | Consentimientos o constancia de ellos, sin datos que permitan relacionarlos con las sesiones | 1 |
| 11.6, fila «Roles» | Asignación de cada función | 1 |
| 11.10 | Compromiso de aporte de cada socio | 1 |
| 12.5 (RL-02 y RL-12) | Canal de contacto y validación legal de `/privacidad`; contrato de cesión del software (se gestiona en 2027) | 2 |
| 13.12 | Registro del anunciante (RF-47, RF-49 y RF-50); estado de RL-02, RL-09 y RL-12, este último junto con Cristóbal | 2 |
| 13.18 | Documentación del código | 1 |

## Sin responsable escrito (5)

| Sección | Qué falta |
|---|---|
| Anexo 9.A | Transcribir el registro de supervisión completo (la Tabla 9.5 trae un extracto de 12 entradas) |
| 11.8 | Confirmar el acuerdo de difusión con quienes egresan |
| 12.16 | Procedimiento para pedir los consentimientos |
| 13.8 | Que una persona distinta de quien escribió las pruebas corra `npm test` y anote la fecha, el commit y el resultado |
| 13.12 (RF-25) | El resultado de T2, si incluye el puntaje ponderado |

## Por decidir

1. **¿Quién trae la captura del tablero?** El informe se la pide a Alejandro en tres lugares (9.3.4, Anexo 9.B y 13.6) y a Rafael en otros cuatro (K1 de 9.3.4, 12.7 y dos veces en 12.9). Una sola captura sirve para las ocho marcas.
2. **Lo que más rinde.** La encuesta (14 marcas) se cierra con una frase. Después vienen las horas reales: 11 marcas dependen de las horas de los tres.

## Cómo volver a contar

Cuenta las marcas sobre `main` y resta las 4 que solo explican la notación (introducción del documento, inicio de los capítulos 9, 12 y 13):

```
git fetch origin
git show origin/main:docs/entregable/Entregable_Parte_II.md | grep -o "\[COMPLETAR" | wc -l
```
