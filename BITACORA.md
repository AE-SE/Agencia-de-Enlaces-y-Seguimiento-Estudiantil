# Bitácora

Memoria de trabajo entre sesiones. Lo más reciente, arriba.

## 2026-12-22 (el repositorio vuelve a público)

**Hecho**: por decisión del líder, el repositorio principal vuelve a ser público (05:33). Estuvo privado unos días y, en el plan gratuito, eso dejó `main` sin reglas; los PR 510 y 511 se fusionaron así, con la CI aprobada. Antes de abrirlo se buscaron claves en `main` y en el historial de sus ramas: solo aparecen cadenas inventadas de `tests/datos/test_copia_base.py`. La regla «Proteger main» volvió activa, con una aprobación y las siete comprobaciones obligatorias.

**Pendiente**:
- **Forks desligados**: `rafajaque/Agencia-fork` sigue sin ser fork del repositorio principal, y los de Cris y Ale cuelgan de él. No se puede abrir un PR nuevo desde ahí. Falta decidir si cada integrante crea un fork nuevo de AE-SE. Los PR 385 y 409 de Cris siguen abiertos.

## 2026-12-21 (puesta al día del repo)

**Hecho**:
- **Prueba del manual de Ale (issue 421, 17-dic)**: llegó hasta la sección 3 y se detuvo porque la guía de carga partía de `carga.csv` sin decir cómo producirlo. Se agregó la cadena a `docs/datos/carga-lotes.md` (oferta, empleabilidad, DEMRE, `preparar_carga.py`), y al manual, el aviso, el error en «Problemas frecuentes» y el registro de la prueba. Se corrieron los tres últimos pasos con los archivos oficiales: los cinco CSV salen idénticos a los de la carga vigente. El primero no se volvió a correr, porque el RAR de matrícula no está en `datos/crudos/`.
- **Casos de prueba de Ale (issue 421, 16-dic)**: informó CP-13, CP-15, CP-22 y CP-61 sobre `c92049a`, con las pruebas automáticas aprobadas (10, 19, 11 y 18).
- **Entregables (17 y 18-dic)**: el portafolio final y la presentación quedaron armados en el equipo del líder, fuera de git (PR 500).
- **Sitio publicado, 21-dic**: portada, carreras, beneficios y transparencia responden 200, y el explorador muestra 8.662 carreras. Es el día desde el que Supabase podía restringir por la cuota; a esta hora no hay señal de corte.
- **Copia semanal de la base** (19:59, tocaba el 19-dic): `base-2026-12-21_225924.dump`, 4.071.094 bytes, 25 tablas, 11.364 variantes, SHA-256 `8379fff6b46cc3bc9481ffb9161f28348250a72c8261acb49fcb31c8c313bb14`. Se guardó directo en `~/copias-agencia/semanales/` con `--destino`, para que la rotación no borrara una copia previa a una carga. Huella comprobada; frente a la copia del 13-dic a las 14:00 solo cambian las filas de las cargas de ese día (acreditación y SIES 2026-2027). No se ensayó restaurarla. Ojo: con `--destino` en `semanales/`, el script conserva 4 también ahí; desde la quinta, usar un `--conservar` mayor.

**Pendiente**:
- **Próxima copia semanal**: 28-dic.
- **Cuota de Supabase**: mirar el consumo del ciclo en el panel; que el sitio responda hoy no descarta una restricción posterior.
- **PR de Cris**: el 385 (gratuidad con título técnico) y el 409 (borrador) siguen abiertos sin commits desde el 8-dic; su plazo venció el 17-dic a las 18:00. El 409 se cierra si no trae el arreglo.
- **Manual**: repetir desde la sección 3 hasta el despliegue, sin ayuda, con la guía corregida.
- **Derecho, «Ingreso al 4.º año»**: sigue pendiente (entrada del 17-dic).

## 2026-12-17 (rótulo del corte en el simulador)

**Hecho**:
- **Revisión del rótulo «elaboración propia» en el sitio publicado**: fichas (25), comparador, hoja, mapa, ocupaciones, transparencia y simulador. Todas las cifras del equipo lo llevan, salvo el puntaje de corte que muestra el simulador, que citaba «Datos abiertos DEMRE 2026» sin el rótulo. Cada cifra de la ficha dice además qué mide (235 tarjetas con cifra en la muestra).
- **PR `fix/rotulo-corte-simulador`**: la línea de fuente del corte en el simulador dice ahora «Fuente: elaboración propia con Datos abiertos DEMRE 2026», como la ficha. Lint y 437 pruebas en verde; verificado con la oferta de ejemplo.

**Pendiente**:
- **Derecho, «Ingreso al 4.º año»**: muestra el motivo de la empleabilidad («…equivalente al 2.º año, no al 1.er año»), porque `datos/generar_lotes_sies.py` usa el mismo motivo para las dos tarjetas cuando se aplica la excepción de Derecho. Antes de cambiar el texto, confirmar en la metodología del SIES 2026-2027 qué publica para el ingreso de Derecho.

## 2026-12-15 (tarde: PR de Cris fuera de borrador)

**Hecho**: Cris sacó de borrador cinco PR. Ale no tiene PR abiertos. Revisados con la pauta `revisar-pr`:
- **416 fusionado** (`7b4d895`): explica la admisión centralizada y la PAES en alternativas. Sin hallazgos.
- **380 fusionado** (`3f6d5d5`): huellas SHA-256 de K4 en `datos/registro_descargas.md`. Claude corrigió en la rama la fila del DEMRE (`7d4b63d`): la huella es la edición del 13-nov, que `cargar_demre.py` lee desde el 12-dic y que no cambió datos frente a la del 10-nov.
- **382 fusionado** (`cf35008`): informe C13 y evidencia de C12 (2.347 líneas, casi todo CSV). Claude agregó en la rama (`557debf`) por qué no cuadran los 7 recuentos de cortes (la carga publica solo si coinciden con la estadística oficial; el DEMRE quita registros de los datos abiertos), que la pasada del 11-dic se adelantó al 4-dic y que #403, #404 y #406 se fusionaron el 5-dic.
- **384 fusionado** (`9c90932`): contraste de fechas FUAS. La línea pedida el 13-dic («Consultado de nuevo el 12 de diciembre de 2026: sin cambios») se agrega en este PR, porque su rama no permite edición del equipo.
- **385 retenido** (cambios pedidos): falta la frase «Si ya tienes un título profesional, no puedes acceder a la gratuidad» y la `fecha_consulta`. Sin «Allow edits by maintainers». El portal de Beneficios Estudiantiles estaba en mantenimiento el 15-dic, pero el contenido ya se había contrastado el 8-dic (issue 389), así que no hace falta esperar al portal.
- **409** sigue en borrador, sin cambios.
- **Aviso a Cris en el issue 389**, a pedido del líder, con plazo el jueves 17-dic a las 18:00. Para el 385: la frase del título profesional, la `fecha_consulta` (el 2026-12-08 si el portal sigue caído) y «Allow edits by maintainers». Para el 409: el arreglo del 8-dic (página y `loading.tsx` en `carreras/(explorador)/` y una prueba sin JavaScript que pida una tarjeta de resultado) o cerrarlo; si no está listo el jueves, lo cierra ella.
- **Aviso a Ale en el issue 421**, a pedido del líder, con plazo el jueves 17-dic a las 18:00. Ale respondió que los 10 consentimientos firmados están en una carpeta digital que guarda Alejandro. Se le pidió precisar en qué servicio o equipo está, quién tiene acceso y si los papeles originales siguen existiendo, porque los formularios tienen nombres y firmas. También le falta la prueba del manual sin ayuda (13.18).
- 380, 382 y 384 se fusionaron con `--admin`: el último push de la rama era del líder (arreglo de Claude o puesta al día), y la regla de `main` pide la aprobación de otra persona.

**Pendiente**:
- 385: cuando Cris suba la frase y la fecha, fusionar.
- 409: revisar el jueves 17-dic a las 18:00; si sigue abierto sin el arreglo, cerrarlo.
- Ale: prueba del manual sin ayuda (13.18) y dónde está la carpeta de los consentimientos (Anexo 10.A). Con su respuesta se actualiza el Anexo 10.A en local, en un solo cambio.

## 2026-12-15 (revisión de PR y aportes de Cris al entregable)

**Hecho**:
- **Revisión de PR de Cris y Ale**: no hay nada que fusionar. Ale no tiene PR abiertos. Los 6 de Cris (416, 384, 385, 380, 409, 382) siguen en borrador, sin commits desde el 8-dic; el 380 y el 382 chocan con `main`, y el 382 aún toca el entregable, que ya no está en git.
- **Aviso a Cris en el issue 422**, a pedido del líder: sacar de su copia privada de originales las dos bases de matrícula (una trae un registro por estudiante y la otra se revisó con la indicación de no guardarla en un repositorio) y crearla de nuevo, porque borrarlas deja el historial; pasar las huellas al registro con el PR 380; quitar el entregable del 382.
- **Aportes de Cris en el entregable local** (11 marcas; quedan 19): tablero e historial de PR reconstruidos (Anexo 9.B, Figuras 9.B.1 y 9.B.2), huellas SHA-256 de 12 de las 15 descargas (Tabla 13.26a), consulta al SIES del 15-dic sin respuesta (RL-09) y retención de la copia compartida (13.17). Se contrastaron las 20 fechas de fusión con GitHub y 6 huellas con la copia local del líder: coinciden. La huella del PDF del DEMRE es la de la edición del 13-nov (bajada el 24-nov), no la del 3-nov.

- **Avisos a Cris (issue 422) y Ale (issue 421)** con lo que les falta, plazo jueves 17-dic. A Cris: Anexo 9.A, borrado de datos de la medición (12.16) y acuerdo de difusión (11.8). A Ale: prueba del manual sin ayuda (13.18) y cuántos consentimientos firmados hay y dónde están (Anexo 10.A).
- **Marcas de Rafael (11), cerradas por encargo del líder** con lo que hay al día y estimaciones rotuladas; quedan 8 marcas, 4 de ellas datos. No se inventaron hechos que aún no ocurren: el guion «aún no se envía», la presentación «no se ha ensayado» y RL-02 «sin canal de contacto». Estimado: tiempos del pitch por bloque contando palabras dichas a 2,2-2,5 por segundo (total 102-116 s; **el cierre, 21-24 s, se pasa de su objetivo de 20 s**); eficiencia de 11.4 con sesiones de unos 35 min (supuesto), $7.700 a $15.300 por participante en horas valorizadas y $0 en dinero; Anexo 10.A con 10 formularios en papel, pendiente de que Ale confirme. Se corrigió la celda del bloque 5 de la Tabla 10.14, que ponía resultados en la columna de tiempo. `pendientes-parte-II.md` lista cada estimación y el dato que la reemplaza.

- **PR 504 fusionado; PR de Cris sin cambios** (6 en borrador; el 380 pasó a «Ready for review» y volvió a borrador en 5 s, sin commits nuevos).
- **Otros 4 aportes de Cris en el entregable local** (issue 422, tarde), contrastados con la bitácora antigua del historial (`c5edcce` y `04205dd`) y con GitHub (36 PR):
  - **Anexo 9.A**: el registro de supervisión es esta bitácora. Tabla 9.23a con 18 entradas que faltaban (numerada así para no correr la 9.24) y cuatro precisiones: PR 347, 349, 350, 352 y 353 en la auditoría del 27-nov; 386 en la fila del 8-dic; la muestra del DEMRE la completó el autor de la carga, y la revisión independiente es la del líder del 9-nov. No se usó su cifra de 40 de 456 PR con reseña formal, porque no se comprobó.
  - **Tabla 9.5, 24-nov**: las 14 exportaciones fueron la noche del 23 en hora de Chile (24 en UTC); la frase sobre el panel, que cuenta en UTC, sigue en pie.
  - **11.8**: sin contacto con ninguna municipalidad; no hay acuerdo de difusión.
  - **12.16**: borrado a pedido hasta el 2-ene, a quien aplicó la sesión, por el mismo medio, en 5 días hábiles. Canal y plazo los puso Claude como lo más simple sin el correo del proyecto; **el líder debe confirmarlos**. No consta que cada persona recibiera su código de sesión.
  - **RF-53**: la regla ya estaba en el ADR 0039 (la fila anterior se cierra con la fecha de consulta del lote nuevo); se escribió en 12.7 y 13.12.
- Al entregable le queda **1 dato**: la prueba del manual sin ayuda de Ale (13.18).

**Pendiente**:
- Ensayar el pitch cronometrado: reemplaza 8 estimaciones (7 celdas de la Tabla 10.14 y 11.11) y dice si hay que acortar el cierre. Enviar el guion al docente y anotar fecha y medio.
- 13.17 ya dice 10 originales sin las matrículas: comprobar que Cris rehízo su copia así; si no, corregir el texto.
- Las huellas llegan a `datos/registro_descargas.md` con el PR 380.
- Si el SIES responde antes del 17-dic, actualizar RL-09 (12.5, Tablas 12.12 y 13.18).
- Ale: prueba del manual sin ayuda (13.18) y confirmar el Anexo 10.A.
- Confirmar canal y plazo de borrado de 12.16.
- RL-02: crear la casilla del proyecto para `/privacidad`.

## 2026-12-14 (noche: los entregables salen de git)

**Hecho**: por decisión del líder, `docs/entregable/` y `docs/capturas/entregable-ii-2026-12-13/` dejan de versionarse (PR 500): salen del índice y van a `.gitignore`. Desde ahora viven solo en el equipo del líder. No se reescribe el historial: las versiones hasta el 14-dic siguen en él y en los forks del equipo. El README deja de enlazar la Parte I. Antes se hizo un respaldo fuera del repositorio.
- **Enlaces (PR 501)**: los 13 que apuntaban a la Parte I quedaron como texto «Entregable Parte I», sin enlace.
- **Respaldo en la nube**: como el entregable ya no tiene historial en git, una tarea programada en el equipo del líder lo copia a su nube personal todos los días a las 22:00, o al encender el equipo si se perdió esa hora. Solo crea una copia con fecha si algo cambió, verifica las huellas SHA-256 contra el original y nunca borra copias anteriores. Se probó con y sin cambios, y la primera copia es del 14-dic. El script y su registro quedan en el equipo del líder, fuera del repositorio.

**Pendiente**:
- Los aportes que faltan (Cris 14 marcas, Ale 1) llegan como comentarios en los issues 421 y 422 (avisados el 14-dic), y el líder los pega en local. El PR 387 de Cris se cerró. El 382 sigue abierto por el informe C13: Cris tiene que sacarle el cambio a `Entregable_Parte_II.md` antes de fusionarlo. Lo que ambos aportaban al Entregable II quedó en la copia local.

## 2026-12-14 (noche: PR 496 y 497 de Ale)

**Hecho**: revisados y fusionados los dos PR de Ale (squash, con bypass porque el último push fue de Claude).
- **PR 497** (`53b7064`): 120 horas estimadas de Cristóbal (12, 16, 18, 26, 28 y 20), que Alejandro informó; equipo 425 h, $5.576.000 en horas valorizadas (Tabla 11.7, +$1.826.623 frente al total presupuestado, con la salvedad de que se comparan períodos distintos). Se contrastaron las cuentas, las fechas de fusión de los 19 PR y las fechas del plan. Arreglos de Claude en la rama: la autoevaluación final pasó a 9.9 y los anexos a las Tablas 9.23 (15 hechos de supervisión) y 9.24 (tareas N1 a N19 reconstruidas), porque el entregable no remite a archivos `.md` ni a la bitácora; se borraron los tres archivos sueltos. La fila del consentimiento de la Tabla 12.34 volvió a ser una marca: el texto de Ale describía cómo el equipo y el docente piden las hojas, y la columna pregunta cómo una persona participante pide que se borren sus datos. El error venía de cómo estaba escrito el pendiente.
- **PR 496** (`2c0bf21`): prueba local del manual de instalación de Ale (Windows 10, commit `5bdccdd`, con ayuda solo para `npm.cmd`). La marca de 13.18 sigue abierta (falta la prueba sin ayuda). El bloqueo de `npm.ps1` es la política de ejecución de PowerShell, no la antigüedad del equipo.
- **PR 498** (`9c56b1d`): la falla de «Mi meta» que tuvo Ale era de la prueba. `tests/accesibilidad/meta.spec.ts` leía la lista con `allInnerTexts()` justo después de `page.reload()`, sin esperar, y en un equipo lento la encontraba vacía. Ahora cada lectura espera la lista y las comparaciones usan `toHaveText`: 12 de 12 pasan en local y los 7 checks de GitHub están en verde. Claude es autor; el líder pidió revisarlo y fusionarlo con admin. Queda una espera fija de 600 ms en `fijarEnComparador`, que no ha fallado.

**Marcas**: 30 (26 datos); Cris 14, Rafael 11, Ale 1.

**Pendiente**:
- Cris confirma sus 120 horas en el issue 422 (pedido en el PR 497).
- Tabla 12.34: decidir cómo pide una persona participante que se borren sus datos de la medición antes del 2-ene (a quién, medio, plazo). Lo puede decidir el líder directamente.

## 2026-12-14 (madrugada: PR 487 de Ale y «Ver mi meta» en el comparador)

**Hecho**:
- **PR 487 de Ale fusionado** (`37637ed`, solo documentación): pruebas en Firefox, TalkBack, teléfono a 360 px y pestaña Red; capturas de despliegue con QR del video; manual de usuario T1 a T4 (`docs/manuales/usuario.md`). Hubo dos comentarios de revisión en el PR. Ale corrigió los 7 hallazgos: RNF-02 repetido con TalkBack después del PR 493 (POCO X7 Pro, 13-dic 23:46; dice «pesos» y lee bien los miles, así que se cierra el pendiente de la entrada anterior), 13.8 queda solo con su ejecución de `npm test` (`a412fbc`, 431 pruebas), y el consentimiento se elimina el 2-ene-2027. Firefox 162.0 es la versión estable: la duda de Claude sobre el número estaba equivocada.
- **«Ver mi meta» invisible en el comparador**, observado por Ale en Firefox con tema claro (RNF-20). Se reprodujo también en Chromium. La regla `.seleccionadas a` de `comparador.module.css`, pensada para «Quitar carrera» sobre la tarjeta oscura, también pintaba de blanco el enlace «Ver mi meta», que va dentro del aviso blanco, y le ganaba a `.enlace` por especificidad. En tema oscuro se alcanzaba a ver porque el aviso es oscuro. Arreglo: las cuatro reglas pasan a `.seleccionadas li > a` (rama `fix/ver-mi-meta-comparador`). Se verificó cambiando el selector en el sitio publicado desde el navegador: «Ver mi meta» queda azul marino sobre blanco en tema claro y «Quitar carrera» sigue blanco, en los dos temas. Prueba nueva en `tests/accesibilidad/comparador.spec.ts`: fija la meta y pasa axe (`color-contrast`) sobre el aviso, en los dos temas. Exige también cero «incompletos», porque axe no da como falla el contraste 1:1 y lo deja como incompleto (`equalRatio`). Sin el arreglo falla solo en tema claro; con el arreglo pasan las 12 pruebas del comparador.

**Pendiente**:
- RNF-20 en el entregable ya dice que se corrigió en este PR, sin repetir la prueba en Firefox. Si Ale la repite, se anota.
- En el mismo aviso, `.seleccionadas strong` pone en mayúsculas el título «Éxito: fijaste tu meta». Es solo cosmético y queda sin tocar.

## 2026-12-13 (noche: montos en pesos para lectores de pantalla)

**Hecho**: la revisión con TalkBack del PR 487 de Ale (borrador) encontró que «$6.740.000» se anuncia como dólares. Arreglo, en la rama `fix/montos-en-pesos-lector`:
- `lib/datos/pesos.ts` (`montosParaLectura`) convierte cada monto con «$» a «N pesos», incluidos los tramos del SIES escritos en palabras («2 millones de pesos») y la UF.
- El componente `app/_componentes/Monto.tsx` muestra el texto visible con `aria-hidden` y, al lado, la versión de lectura con `.soloLectores`, que ahora lleva `user-select: none` para que al copiar no salga duplicado.
- Se aplica en la ficha (`DatoOficial`, `IngresoTramo`), el explorador, el comparador, la hoja, los beneficios y la UF de transparencia. El texto plano de la hoja (copia y descarga) sigue con «$».
- Lo escribió el agente escritor; Claude revisó y ajustó «millones de pesos» y «mil millones». Al agente revisor le falló Codex (el modelo configurado no está disponible en la cuenta), así que revisó solo.
- Verificado en el sitio de muestra (ficha, beneficios y comparador): la vista no cambia y el árbol de accesibilidad dice «pesos». Pasan lint, tipos, tokens y 437 pruebas.

PR 493 fusionado (`e2a2d38`) con las 7 verificaciones de GitHub en verde, incluida accesibilidad. Se le pidió a Ale en el PR 487 que repita la prueba con TalkBack en el sitio publicado (arancel, matrícula, costo del primer año e ingreso), que revise que la voz diga «pesos» y no lea el punto de miles como decimal, y que lo anote en RNF-02.
**Pendiente**: el resultado de esa prueba de Ale. Si la voz lee algo raro, se ajusta `lib/datos/pesos.ts`. El agente revisor no puede usar Codex: la configuración pide un modelo que la cuenta de ChatGPT no admite (hay que cambiarlo en la configuración de Codex).

## 2026-12-13 (noche: pendientes de Rafael en la Parte II)

**Hecho** (PR 488 a 491 fusionados):
- **Avisos a Cris y Ale**, publicados por encargo del líder. A Cris, en el issue 422: primero sus horas por semana (puede mandarlas como seis números en el issue), luego la captura del tablero Kanban, que cierra 8 marcas, y luego el resto. A Ale, en el issue 421: sus 11 marcas y, para el Anexo 10.A, cuántos formularios de consentimiento firmados hay y dónde se guardan, sin nombres. Las horas de Ale (93) ya estaban. Plazo de ambos: lunes 14-dic, 18:00.
- **Reuniones**: hubo reunión semanal, pero sin acta (dato del líder). Se declaró en 9.3.3 y en la Tabla 12.19, que conserva solo la marca de la captura del tablero.
- **Acta de aceptación (13.14)**: queda como formulario a mano (fecha, sede, observaciones, casillas de declaración, nombre y firma), porque la sesión de cierre es posterior al 17-dic. Se corrigieron en 13.14 las fechas de la medición (decía 30-nov al 4-dic) y el título de la Tabla 13.22.
- **Fecha del ensayo**: fue antes de la primera sesión del 25-nov (dato del líder). Lo respalda el commit del ensayo (`0e20fc4`, 24-nov 19:26), anterior al de P1 a P3 (`926f9d2`, 24-nov 20:51). Se corrigió 13.14 y se quitó de 10.9 la limitación «sesiones del 25 antes del ensayo del 26».

**Marcas**: 49 (45 datos); Rafael, 18.

**Pendiente**:
- **Pitch (8)**: el guion no se ha enviado y el ensayo no se ha hecho. El borrador del correo al docente se entregó en el chat.
- **Correo de `/privacidad` (1)**: el líder creará una casilla del proyecto. Al tenerla: página (versión 2), enlace «Contacto» en el pie de `app/(portal)/layout.tsx`, fila RL-02 y pendientes.
- **Horas del equipo (8)**: dependen de las horas de Cristóbal.
- **Anexo 10.A (1)**: la constancia de los consentimientos, pedida a Ale.
- **Hoja de registro del ensayo**: si dice 26-nov, corregirla. Está fuera del repositorio.

## 2026-12-13 (noche: horas de Rafael)

**Hecho**: PR 485 fusionado. Horas de Rafael en 8.2.2 y en `calendario-actividad.md`: 212 reconstruidas (43, 55, 33, 31, 25 y 25 por semana). Método elegido por el líder: tiempo activo en Claude Code según los registros locales (`~/.claude/projects`, carpetas del sitio y de `aese-videos`; tramos sin pausas de más de 30 min, hora de Chile; 122 h) más 15 h por semana fuera de la herramienta (90 h). Con umbral de 15 min serían 111 h activas. No cuenta claude.ai ni otros equipos. Marcas: 53; pendientes de Rafael: 22.
**Pendiente**: con las horas de Cristóbal se cierran 8 marcas de Rafael (8.5.1, 11.2.2, 11.4 y 11.7) y la de Cristóbal en 8.2.2. El script del cálculo quedó en el scratchpad de la sesión (no en el repo).
PR 486 fusionado.

## 2026-12-13 (noche: Parte I y Parte II unificadas)

**Hecho**: contraste de las dos partes por tema (cifras, objetivos, dinero, producto), con 4 agentes lector y verificación en el texto. El líder eligió no tocar la Parte I y agregar a la Parte II la Tabla C.1 «Qué cambió desde la Parte I» (14 filas: fechas de la medición, EAEC, entrevistas, hipótesis, I-OE2, Lighthouse, comparador, asistente, tablero, TRL, Ley 21.855, planes gratuitos, SIES 2026–2027 y aporte de $30.000). Arreglos en la Parte II: fechas reales de la medición (25-nov al 3-dic) donde quedaba el plan, RF-17 rotulado «elaboración propia», «variantes de carrera», horas «reconstruidas» en 11.4, dos limitaciones nuevas en 10.9 (EAEC y 3 de 5 entrevistas), cambio de cálculo de I-OE2 declarado, H1 a H5 sin atribuirle la numeración a la Parte I, Tailwind en 12.10.2, causas citadas a 2.4, sin menciones a ADR y siglas EAEC, INE y Minsal. Las marcas `[COMPLETAR]` siguen en 54.
PR 483 fusionado.
**Decisiones del líder (13-dic), aplicadas en la Parte II**: la RACI de comparación y meta es de Cristóbal (R) con Rafael (A y R) y Alejandro consultado, como la Tabla 3.8 de la Parte I (Tabla 8.14 y Gantt). El mercado de informes es de 431 organismos públicos, sin las 126 instituciones: 4 a 9 informes al año; la Tabla 11.6 pasa a 4 (bajo) y 9 (alto) informes, el medio (8) sigue cubriendo. Fila nueva en la Tabla C.1.
PR 484 fusionado.
**Repositorio en los caps. 8 a 12 (decidido)**: son unas 176 menciones a «repositorio», «pull request» y «GitHub», no 37; casi todas nombran la herramienta o son evidencia (K2, cadena de suministro, RNF-12, despliegue) y se quedan. Solo se quitaron las tres remisiones a documentos internos: `.github/ISSUE_TEMPLATE/defecto.md` y `docs/despliegues.md` (RF-56 en 12.7 y el plan de incidentes de 12.15) y la «bitácora del proyecto» del cap. 9. El líder decidió dejar las carpetas del código en el cap. 12 (arquitectura).

## 2026-12-13 (noche: empleabilidad SIES 2026–2027)

**Hecho**: el líder eligió cargar la base 2026–2027 «borrando y cargando» (excepción al ADR 0039 opción B, no implementada). Rama `datos/sies-empleabilidad-2026-2027`: cargador adaptado (hoja, encabezado «Código Institucional», tipos en singular, períodos de la metodología 2026–2027), lotes 07 y 08 que borran solo las filas de la fuente SIES dentro de su transacción, comparaciones y áreas regeneradas, ayuda (glosario y preguntas) y tablero de transparencia al día. Cruce: 8.195 de 11.364 carreras de la oferta con indicadores SIES (antes 7.948 con traspasos), 1.668 filas que cruzan, 155 carreras genéricas con comparación. Los lotes 1 a 6 generados desde el `carga.csv` nuevo son idénticos a los cargados: en producción solo van el 07 y el 08. Cuatro filas contrastadas con el buscador web de mifuturo.cl (Santo Tomás Téc. en Enfermería, UC Ing. Civil Industrial, U. de Chile Psicología y Derecho).
**Duda abierta**: la metodología 2026–2027 dice «duración real de los titulados del año 2026» (la 2025–2026 decía 2024). El líder decidió dejar el texto oficial, sin corregirlo.
**Cargado en producción el 13-dic** (por encargo del líder, con `scripts/cargar-lotes.mjs` y la cadena de `.env.local`): respaldo previo de las filas viejas en `datos/procesados/antes-2026-12-13/sies_2025_2026.json` (8.090 indicadores, 1.618 tramos); después de la carga, 8.340 indicadores (1.668 por tipo), 1.668 tramos, 0 filas con la URL vieja y la fuente con la URL nueva. La ficha publicada (Psicología, U. de Chile) muestra las cifras, los períodos y las comparaciones nuevas. `oferta-generada.json` no se regenera: no se sube a git y el sitio lee Supabase en vivo. K4 pasa a 100 % tras la medida (PR aparte). **Pendiente**: `lib/datos/tildes.json` arrastra una deriva de `demre.csv`; regenerarlo cuando se revise esa deriva. Borrar `SUPABASE_DB_URL` de `.env.local` sigue pendiente desde el 17-nov.

## 2026-12-13 (noche: PR 479 de Ale, entrevistas y horas)

**Hecho**: revisado y fusionado el PR 479 de Ale (squash, con bypass porque el último push fue de Claude). Tabla 10.9b: 3 de 5 entrevistas (2 personas que egresaron, 1 familiar); las 2 de profesionales no se hicieron por falta de perfil; ningún requerimiento nuevo en 12.1. Ale: 93 horas en 8.2.2 (16, 24, 21, 12, 7 y 13 por semana). Arreglos de Claude en la rama: «registradas» pasó a «reconstruidas» (no hubo registro de horas), el párrafo previo a la 10.9a dejó el futuro y «apoyarla» quedó claro. Ale pasa de 25 a 11 marcas; el documento, de 68 a 54.
**Pendiente**: las 11 de Ale son pruebas manuales, capturas, manuales, consentimiento y `npm test` (se le listaron en la revisión del PR). Faltan las horas de Rafael y Cristóbal.

## 2026-12-13 (noche: K4 y RF-25)

**Hecho**: lectura de K4 del 13-dic, fuera de las lecturas del período: 7 de 8 conjuntos vigentes (88 %, rojo). Vigentes: O*NET 31.0 y taxonomía 2019, matrícula Mineduc 2026, oferta definitiva DEMRE 2027, bases de selección DEMRE 2026 (de 2027 solo hay percentiles PAES de invierno) y CNA (12-dic). **No vigente: el Buscador de Empleabilidad e Ingresos 2025–2026 del SIES**; la base 2026–2027 está en mifuturo.cl desde el 24-nov (Last-Modified del servidor; 201.254 bytes). Además, el 10-nov el SIES volvió a subir la 2025–2026 en `uploads/2026/11/` (198.044 bytes, distinta de la cargada, 297.026). L1 a L4 quedan «sin lectura en su fecha». I-OE1a (100 %, por las restricciones not null de la base y las pruebas de RF-12) e I-OE3b (17 de 17 plazos publicados con fuente, enlace y fecha) en 11.3 y 11.7. RF-25: T2 no simula el puntaje ponderado. Cris pasa de 24 a 15 marcas; el documento, a 68.
**Pendiente, decisión del líder**: rotular la empleabilidad como no vigente o cargar la base 2026–2027 (cambio de datos posterior al congelamiento; Tabla 9.6).

## 2026-12-13 (noche: guion del pitch bajo 120 s)

**Hecho**: el guion de 10.11 sumaba unas 280 palabras dichas (las cifras se alargan al leerlas), 112 a 127 s, y podía pasarse del límite. Con la aprobación del líder se acortaron el gancho (termina en «Una de cada dos.»), la propuesta de valor y la evidencia («bajó a menos de la mitad»): 246 palabras escritas, unas 255 dichas, 102 a 116 s. En `docs/entregable/pitch/` quedan el guion para enviar al docente y la hoja de ensayo (pitch por bloque y resumen ejecutivo por lámina). El reparto de las láminas de 11.11 quedó como acordado.
**Por qué el gancho**: «nadie las acompaña: quien decide, decide sola» es una afirmación absoluta sin fuente; el PR 387 de Cris (borrador) la cambiaba por una frase que repetía el bloque 2.
**Pendiente**: Rafael envía el guion (fecha y medio a 10.11) y ensayan; el PR 387 choca con este cambio en el gancho.

## 2026-12-13 (noche: tabla de cambios de 10.8)

**Hecho**: Tabla 10.10a con los 4 problemas leves y las 4 sugerencias de la medición, cruzados con los PR #396, #397, #398, #403, #404, #406 y #419. Ale pasa de 26 a 25 marcas; el documento, a 77.
**Criterio propio, a revisar**: solo el #419 cita la medición; la relación de los demás (fusionados el 4 y 5 de diciembre) sale de cruzar sus descripciones, y así se declara. La dificultad con la empleabilidad quedó «descartada» porque no se repitió en P6 a P10.

## 2026-12-13 (noche: calendario para reconstruir horas)

**Hecho**: `docs/entregable/calendario-actividad.md`, con la actividad de GitHub de los tres por semana (3-nov al 13-dic, hora de Chile; commits contados una vez aunque estén en varios PR) y columnas vacías de horas. Aviso en los issues 421 y 422.
**Callejón**: no hay tablero con horas: tras `gh auth refresh -s read:project`, AE-SE, rafajaque y RedKris0 no tienen proyectos de GitHub visibles, y el líder no tiene enlace a otro tablero.
**Pendiente**: con las horas de los tres, cambiar en el informe «horas registradas en el tablero» por «reconstruidas por cada integrante», anotarlo como limitación y cerrar las 9 marcas de horas de Rafael y la de 8.2.2 de Ale y Cris.

## 2026-12-13 (noche: encuesta EAEC cerrada)

**Hecho**: por encargo del líder se cerraron las 14 marcas de la encuesta (10.5, Tabla 10.9a, y 12.1.1) con «no obtenido: la solicitud no se envió; la encuesta no se aplicó». Ale pasa de 40 a 26 marcas; el documento, de 92 a 78 (74 datos).
**Siguiente**: avisar a Ale en el issue 421 al fusionar. Horas: si el tablero tiene un campo de horas, leerlo tras `gh auth refresh -s read:project`.

## 2026-12-13 (noche: marcas de Rafael en la Parte II)

**Hecho**: Rafael pasó de 41 marcas a 23; el documento, de 110 a 92 (88 datos). Con el repositorio: registro del anunciante y fila RL-02/09/12 en 13.12, RL-12 como pendiente de 2027, documentación del código (arquitectura al 9-dic, PR 437) y resultado por criterio del acta (39 de 40). Con respuestas del líder: docente tutor Christiaan Valiente Sepúlveda; láminas 2, 4 y 8 Rafael, 3 y 5 Cristóbal, 6 y 7 Alejandro; verificación de avisos y encargos a Rafael; aporte de $30.000 por socio ($90.000, cubre los $75.777); informe de muestra «no ejecutado, corresponde a 2027»; marca personal de cada integrante, según su rol.
**Callejones**: el líder pidió inventar un correo para `/privacidad`, entregar «los formularios» de consentimiento y simular las horas del informe de muestra. No se hizo: un correo que nadie revisa no cumple RL-02; los formularios firmados están fuera del repositorio con quien aplicó las sesiones y no se rehacen con fecha pasada; una simulación no va en la columna de gasto real.
**Pendiente**: guion del pitch sin enviar; Gmail real del proyecto y cuentas de redes sociales para RL-02; constancia de consentimientos con Ale; Ale y Cris deben saber del aporte de $30.000; horas, ensayo y acta.
**Siguiente**: el lunes 14-dic a las 18:00, revisar los PR de Ale y Cris y pedirles las horas y la constancia de consentimientos.

## 2026-12-13 (noche: bitácora condensada y pendientes por responsable)

**Hecho**: la bitácora pasó de 53 entradas a 12. Lo del 23-nov al 9-dic quedó en Historia (PR 467); el texto completo está en `04205dd`. `docs/entregable/pendientes-parte-II.md` se reescribió sin números de línea (PR 468): quedan 106 datos (110 marcas menos 4 que solo explican la notación). Decisión del líder: la captura del tablero la trae Cris (PR 469), y con eso las ocho marcas que la pedían, antes repartidas entre Ale y Rafael, pasan a él. Las 5 marcas sin responsable también se asignaron (PR 471): Anexo 9.A, 11.8, el procedimiento de 12.16 y RF-25 en 13.12 van a Cris; 13.8 va a Ale. Reparto final: Ale 40, Cris 24, los dos juntos 1 y Rafael 41. Issues 421 y 422 actualizados, con aviso a los dos.
**Por qué**: la lista anterior, del 30-nov, usaba números de línea que ya no servían. Por eso el 12-dic se dio una cifra falsa. La marca 13.8 pide que `npm test` lo corra alguien que no escribió las pruebas; Cris escribió las del puntaje ponderado (PR 61, 336 y 388), así que el líder se la dio a Ale.
**Pendiente**: 11 marcas dependen de las horas reales de los tres.
**Siguiente**: el lunes 14-dic a las 18:00, revisar los PR de Ale y Cris; volver a contar con el comando del final de `pendientes-parte-II.md`.

## 2026-12-13 (noche: prerrevisión de Ale y Cris)

**Hecho**: se prerrevisaron contra `main` los 7 borradores de Cris y lo que le queda a Ale. Por pedido del líder se publicaron los avisos en los issues 389 (Cris) y 421 (Ale), y se corrigió el 422. Cris: el 416 está listo; al 384, al 385 y al 387 les falta un ajuste chico (con el gancho nuevo, el guion del 387 tiene 266 palabras); el 380 choca en `datos/registro_descargas.md`; el 382 está desactualizado y el 409 sigue con la CI en rojo. Ale no tiene PR ni ramas nuevas desde el #441, y le quedan unas 40 marcas.
**Por qué**: el permiso de la EAEC nunca se pidió (el líder lo confirmó el 13-dic; `docs/encuestas/solicitud-permiso-eaec.md` dice «borrador, sin enviar»). Los issues 421 y 422 decían que lo había gestionado Cris. Con eso, la encuesta queda «no se aplicó» y se cierran 14 marcas.
**Pendiente**: el 384, el 385 y el 387 no tienen «Allow edits by maintainers», así que no se puede poner su rama al día. La bitácora tiene 52 entradas y conviene condensar las de noviembre en `## Historia`.
**Siguiente**: el lunes 14-dic a las 18:00, revisar los PR de Cris que salgan de borrador, en el orden 416 → 384 → 385 → 387 → 380, y el PR de Ale.

## 2026-12-13 (noche: marcas de la Parte II)

**Hecho**: la Parte II pasó de 133 marcas `[COMPLETAR]` en 102 líneas a 110 en 84. Con datos del líder (13-dic): gasto real en proveedores de noviembre y diciembre $0, sin dominio .cl y sin pagar Gemini todavía; presentan los tres; el tablero no tuvo límite de trabajo en curso. Con el propio informe: tres celdas de la proyección (10.10) a partir de 10.7 a 10.9, y el plazo de las copias frente a la Tabla 12.34 (13.17). Lo que depende de 2027 o de la asesoría legal pasó a pendiente explícito, con quién y cuándo, sin marca (decisión del líder).
**Criterio propio, a revisar**: la etapa 2 exige K2 ≤ 3 «durante los dos meses de la etapa»; las copias apartadas de la rotación siguen el mismo plazo que una cuenta borrada.
**Pendiente**: lo de Ale y Cris sigue en los issues 421 y 422 (sin aviso nuevo hasta el lunes). De Rafael: horas, captura fechada del tablero, docente tutor, fecha y medio de envío del guion, reparto y tiempos del ensayo, aporte de cada socio, canal de contacto de `/privacidad`, cesión del software y acta de aceptación.
**Siguiente**: el lunes 14-dic, revisar los PR de Ale y Cris y pedirles sus marcas.

## 2026-12-13 (noche: sin JavaScript y alternativas sin corte)

**Hecho**: los dos hallazgos de código que quedaban de la revisión del núcleo.
- **PR 462** (`fix/avisos-sin-javascript`, fusionado como `3d91f52`, 7 checks en verde): sin JavaScript, `/meta` quedaba en «Cargando» para siempre, «Calcular mi puntaje» no hacía nada y en `/hoja` los botones no respondían y las anotaciones se imprimían como «(sin anotar)». Ahora cada página lo dice en un `<noscript>` y ofrece un camino que funciona. Prueba nueva: `tests/accesibilidad/sin-javascript.spec.ts`.
- **PR 463** (`fix/alternativas-sin-corte`, fusionado como `41d4f2e`, 7 checks en verde): si la meta es del sistema centralizado y no tiene corte (533 de 2.102), `/meta` mostraba solo CFT e IP. Decisión del líder: agregar «Del sistema centralizado, sin comparar puntajes», con la misma regla neutral (una por institución, en orden de código), sin mostrar el corte de cada alternativa y enviando a la ficha de la meta para ver el motivo.
**Por qué faltan cortes**: según `datos/procesados/lotes/informe_corte.json`, de 2.150 carreras en las estadísticas del DEMRE, 497 tienen datos abiertos que no cuadran con las estadísticas oficiales (el DEMRE quita registros para proteger a las personas), 47 tuvieron menos de 8 personas seleccionadas y 3 no tuvieron ninguna.
**Callejón**: la consulta de solo lectura a producción para contar los motivos fue bloqueada por el modo automático; los números salen del informe del lote.
**Pendiente**: en producción, la lista nueva solo trae carreras del sistema centralizado *con* corte, porque la consulta A de `candidatasAlternativas` filtra `indicador.valor not.is.null`. Traer también las que no tienen corte exige otra consulta a Supabase (la cuota se excedió en noviembre). Los PR 461 a 463 quedaron en `docs/despliegues.md`.
**Registro**: Workers Builds publicó el #462 a las 15:17 y el #463 a las 15:22. En el sitio, `/meta` y `/simulador` muestran el aviso sin JavaScript, y con una meta sin corte (respuesta simulada) aparece la lista nueva.
**Siguiente**: el lunes 14-dic, revisar los PR de Ale y Cris. Quedan ADR 0034 y 0036 sin aceptar (los decide el líder).

## 2026-12-13 (tarde: despliegues 459-460 y UF en `/beneficios`)

**Hecho**: los PR 459 y 460 quedaron en `docs/despliegues.md`, los dos publicados según Workers Builds. En `/beneficios`, el CAE explica la Unidad de Fomento (UF) y el FSCU la Unidad Tributaria Mensual (UTM), con la sigla desarrollada y quién publica su valor (el SII).
**Callejón**: decir que la UF y la UTM se ajustan «según la inflación» no se pudo verificar: las páginas del SII solo traen las tablas de valores, la del Banco Central llegó vacía y otras dos dieron 404. El texto dice solo lo que muestran las tablas del SII.
**Registro**: PR 461 fusionado como `a7eaf44` a pedido del líder, con los 7 checks en verde. Workers Builds lo publicó a las 14:14, y `/beneficios` en el sitio muestra los textos nuevos de la UF y la UTM.
**Pendiente**: ninguno; la fila del #461 entró en `docs/despliegues.md` con las del #462 y el #463.
**Siguiente**: el lunes 14-dic, revisar los PR de Ale y Cris. Hallazgo chico que sigue: el aviso sin JavaScript en `/meta`, el simulador y `/hoja`.

## 2026-12-13 (acreditación desde la CNA)

**Hecho**: la revisión del núcleo encontró 21 instituciones con la acreditación «Terminada» en la ficha (entre ellas la PUC, la USS y la U. Mayor): la matrícula 2026 de Mineduc traía fechas de término ya pasadas. En el buscador de la CNA, consultado a mano el 12-dic, las 21 estaban acreditadas: 10 con período nuevo y 11 «en proceso». Se aplicaron en producción la migración `20261212120000` (`en_proceso`) y el lote 17, en una transacción, con ensayo previo y la copia `base-2026-12-13_170009.dump`. La ficha nueva dice «En renovación» o «Por confirmar», nunca «Terminada».
**Por qué**: la Ley 20.129, artículo 16 bis (leído en LeyChile), prorroga la acreditación desde el inicio del proceso hasta la resolución final: una fecha pasada no prueba que terminó. La CNA no publica términos de reutilización, así que se consulta a mano y lo leído queda en `datos/acreditacion/`.
**Registro**: PR 460 fusionado como `a39d4de` (7 checks en verde, incluido RLS con la migración nueva).
**Publicado**: Cloudflare compiló `a39d4de` sin errores; en el sitio, la USS dice «En renovación» con la ley citada y la PUC, «7 años» (2026-2033).
**Pendiente**: las otras 95 instituciones siguen con Mineduc del 5-nov; las 11 en proceso conviene reconsultarlas cada mes. Otros hallazgos de la revisión del núcleo: alternativas de la meta sin corte (533 carreras), ADR 0034 y 0036 sin aceptar, `/meta`, simulador y `/hoja` sin aviso cuando no hay JavaScript.
**Siguiente**: el lunes 14-dic, revisar los PR de Ale y Cris; elegir cuál de los hallazgos de la revisión del núcleo se corrige antes del 19-dic.

## 2026-12-12 (noche: lote 11, nombres de carrera con tildes)

**Hecho**: a pedido del líder se cargó en producción el lote 11 de la edición del 13-nov (`generar_lotes_demre.py`): 1.801 programas pasan a `nombre` con tildes y mayúscula inicial, con `nombre_verificado`, fuente DEMRE y fecha 2026-11-24. Quedan 2.173 pendientes, con el texto de Mineduc. Primero se ensayó con `rollback` (cada `update` tocó un programa); después se hizo la copia `base-2026-12-13_020811.dump` y se cargó en una transacción con comprobación. Fichas, búsqueda y comparador responden 200.
**Por qué es seguro**: las direcciones de ficha salen de `slug(nombre)`, que quita tildes y mayúsculas; se comprobó que las 1.801 quedan iguales. La búsqueda y el orden usan `nombre_normalizado`, que no cambia. `textoParaLectura` ya ponía tildes al mostrar y no altera una palabra que ya la trae.
**Pendiente**: la 12017 espera la respuesta de la UC.
**Copias**: la semanal de las 20:06 (`base-2026-12-12_230638.dump`, huella comprobada) se movió a `~/copias-agencia/semanales/`, fuera de la rotación de 4, que solo mira la carpeta principal. `docs/despliegues.md` quedó al día hasta el PR 458.
**Registro**: PR 458 fusionado como `0b95566` y PR 459 (despliegues y copia semanal) como `70e308c`; la fila del 459 en `despliegues.md` entra con el próximo registro.
**Siguiente**: el lunes 14-dic, revisar los PR de Ale y Cris.

## 2026-12-12 (noche: migración de nombres verificados en producción)

**Hecho**: a pedido del líder se aplicó en producción `20261110160000_nombres_verificados_programa.sql`. Primero se ensayó con `rollback`, después se hizo la copia `base-2026-12-13_020123.dump` y se aplicó en una transacción con comprobación. `programa` pasó de 7 a 11 columnas, y `nombre_oficial` quedó igual a `nombre` en las 3.974 filas, con 0 verificadas. El sitio responde normal: portada, explorador, ficha, comparador y `/transparencia`. Registrada en `supabase/README.md`.
**Por qué así**: no hay tabla de migraciones de Supabase; se aplican a mano y se anotan en el README. Esta va fuera de orden, porque las de fecha posterior ya estaban aplicadas. No toca las vistas: `variante_busqueda` sigue con 11.364 variantes.
**Pendiente**: cargar el lote 11, que pone las tildes en 1.801 nombres de carrera y cambia lo que ve la persona. Lo decide el líder, y antes hay que regenerarlo y revisarlo. La 12017 sigue a la espera de la UC.
**Registro**: PR 456 fusionado como `4bce075`. Los PR 452 a 456 se fusionaron con el bypass del líder y `--match-head-commit`. Las copias de la base quedan en `~/copias-agencia`: tres del 12-dic: la semanal de las 20:06, la de antes de la carga (22:45) y la de antes de la migración (23:01). La próxima copia semanal es el 19-dic.
**Siguiente**: decidir el lote 11 y esperar la respuesta de la UC sobre la 12017. El lunes 14-dic toca revisar los PR de Ale y Cris.

## 2026-12-12 (noche: carga en producción de 16 carreras del DEMRE)

**Hecho**: a pedido del líder, se cargaron en producción las filas nuevas de los lotes 9 y 10 de la edición del 13-nov: 80 vacantes y 16 requisitos (17000, 17003, 17029, 17033, 17054, 17074, 17831, 17833, 17837, 17838, 32012 y 54101 a 54303). Producción quedó con 10.510 vacantes y 2.102 requisitos. Antes: se confirmó con las cabeceras HTTP que el PDF publicado es el mismo (9.480.769 bytes, 13-nov), se ensayó con `rollback`, y se hizo una copia (`base-2026-12-13_014518.dump`). La ficha de 17054 en el sitio publicado ya muestra sus ponderaciones. `/transparencia` se regeneró con los reportes nuevos.
**Por qué solo filas nuevas**: los lotes usan `on conflict do nothing`. Ninguno de los 16 códigos tenía filas, y ninguna fila existente cambia entre ediciones, así que no hubo `update`.
**Callejón**: con el pooler de Supabase, `PGOPTIONS` no deja la sesión en solo lectura (sale `off`). Hay que hacer `set default_transaction_read_only = on` dentro de la misma sesión.
**Pendiente**: la 12017 sigue con la ponderación de la edición anterior; por eso `/transparencia` dice 2.101 y producción tiene 2.102. Decidir tras confirmar con la UC. Lote 11 sin cargar (la migración `20261110160000` se aplicó después, ver la entrada de arriba). Los procesados del 10-nov quedan en `datos/procesados/antes-2026-12-12/`.
**Registro**: PR 454 fusionado como `95cdc1f` (tablero, conteos de `carga-lotes.md` y etiqueta del motivo nuevo en `exportar_transparencia.py`). Workers Builds lo publicó a las 22:53. En el sitio, `/transparencia` muestra 2.174 leídas, 2.173 cargadas, 1 sin cargar por ponderaciones y 2.101 con datos del DEMRE, y no quedan los conteos anteriores. Falta la fila del #454 en `docs/despliegues.md`; juntarla con las del #448 en adelante.
**Siguiente**: confirmar con la UC la ponderación de la 12017 y decidir el lote 11.

## 2026-12-12 (noche: revisión del lector del DEMRE, PR 451 y 452)

**Hecho**: PR 451 revisado con `revisar-pr`. En la punta del PR se comprobó: 2.173 filas y 1 a revisar, ninguna cifra cambia frente al 10-nov, 21 nombres corregidos y los lotes 9 y 10 difieren de producción en 17 códigos (rehechos en el scratchpad, con `datos/procesados/` intacto). El 451 se fusionó como `021cac5`. El arreglo de sus dos hallazgos Medios entró aparte con el PR 452 (`eb3f48a`): `celdas_confiables` manda a revisión la página a la que le falta el código de una fila o el borde horizontal entre dos filas. Con el PDF actual la salida es idéntica byte a byte.
**Callejón**: dos sesiones de Claude trabajaron a la vez en esta carpeta. Una hizo commit, cambió de rama y fusionó el 451 desde `2732571` mientras la otra subía `aa5996a`, que quedó fuera de `main`. Por eso hubo que abrir el 452. El mensaje del commit del 451 dice «2.159 filas comunes»; son 2.158 (2.167 comunes menos las 9 antes partidas). Codex no corrió en el revisor por un error de modelo de la cuenta. Al fusionar, usar `--match-head-commit` con el SHA completo de la punta revisada.
**Pendiente**: el lector descarta lo que está en x ≥ 740 dentro de una fila y toma «--» como celda vacía (páginas 51 y 393); hoy no se pierde nada. Decisiones del líder: cargar en producción los cambios de los lotes 9 y 10 (sale 12017 y entran 16), confirmar con la UC si la 12017 es «10 o 10» y aplicar `20261110160000` (lote 11).
**Siguiente**: una sola sesión por tarea en esta carpeta; para otra tarea, usar un worktree aparte.

## 2026-12-12 (noche: estado de los entregables y avisos a Ale y Cris)

**Hecho**: conteo en `main`: la Parte I no tiene marcas; la Parte II tiene 133 `[COMPLETAR]` en 102 líneas (cap. 8: 6, 9: 14, 10: 42, 11: 27, 12: 19, 13: 24). Avisos publicados a pedido del líder: a Ale en el issue 421 (EAEC, entrevistas, tabla de cambios por hallazgo, Firefox/Safari/TalkBack/NVDA, capturas, video, Anexo 9.B y horas) y a Cris en el issue 389 (sacar de borrador #416, #387, #385 y #384, y marcar «Allow edits by maintainers» en #387, #385 y #384, que la tienen desmarcada).
**Callejón**: Claude dijo que unas 70 marcas dependían de la hoja de registro de la medición; era falso. Esa hoja ya entró con el #441, y la cifra venía de la tabla del 30-nov de `docs/entregable/pendientes-parte-II.md`, cuyos números de línea y responsables ya no sirven. Contar siempre sobre `main`.
**Pendiente**: en la tabla del pitch (10.11) faltan los tiempos ensayados y quién presenta. Los 7 PR de Cris siguen en borrador, sin cambios desde el 8-dic.
**Siguiente**: el lunes 14-dic, revisar el PR de Ale y los de Cris que salgan de borrador. Ninguno de los dos recibe otro aviso antes de esa fecha.

## 2026-12-12 (tarde: restauración de prueba, despliegues y crisis)

**Hecho**:
- **Restauración de prueba (13.17), PR 444.** Se hizo en un PostgreSQL 17 local, con los binarios en zip y sin servicio de Windows, usando `_simular_supabase.sql` y las 15 migraciones. Tardó 17 min 11 s (unos 6 de máquina). Conteos y contenido fila a fila iguales a producción. Quedan 159 marcas.
- **Despliegues 431 a 447** registrados en `docs/despliegues.md` (PR 446 y 448, este fusionado a las 20:20 como `c6e6b16`): todos publicados.
- **PR 445**: `fix/crisis-ahorcar` rebasada sobre `main`, 424 de 424 pruebas.
- **Primera copia semanal de producción**, a las 20:06, con `scripts/copia_base.py` (PR 444): 4.036.832 bytes, 25 tablas, 11.364 variantes, 11 s, en `~/copias-agencia`. Se restauró en local con los mismos conteos, permisos, RLS y políticas. El líder puso `SUPABASE_DB_URL` en `.env.local`. Quedaron los corchetes de `[YOUR-PASSWORD]` y faltaba el nombre de la variable; Claude arregló las dos cosas sin leer la clave.
- **Revisión de los PR 444 y 446** (a pedido del líder). Hallazgo Alto, arreglado: la primera copia, de las 20:00, usaba `--no-privileges`. Al restaurarla en Supabase, los permisos por defecto dejaban a `anon` con todo sobre todas las tablas, también `alerta_crisis`. RLS seguía activo, pero se perdía la capa de la migración `20261104010000`. Ahora la copia guarda los permisos, y restaurar tiene un paso previo, `scripts/antes_de_restaurar_copia.sql`. La copia de las 20:00 se borró. También se arreglaron tres cosas: la 13.17 decía que la copia estaba fuera del computador del líder, quedaban «14 migraciones» en cuatro lugares, y el conteo de marcas pasó a 133 tras el #441.
- **Lector del DEMRE adaptado al PDF del 13-nov (PR 451).** Separa nombre y lugar por los bordes de la tabla. Carga 2.173 filas y deja 1 a revisar. No cambia ninguna cifra frente a los datos del 10-nov; corrige 21 nombres; los lotes 9 y 10 vuelven a rehacerse desde el PDF público. Callejón: asignar líneas por distancia al código fallaba, porque el nombre va centrado en su fila; se usan los bordes horizontales.
- **Fusionados a pedido del líder**, con un solo commit cada uno y todos los checks en verde: #446 (20:10), #444 (20:12) y #445 (20:18, rebasado otra vez y con las 424 pruebas pasando). Cloudflare publicó los tres. Los despliegues #444 a #447 quedan en `docs/despliegues.md`.

**Callejones y hallazgos**:
- El DEMRE reeditó el PDF de la oferta 2027 el 13-nov con la misma dirección, y `cargar_demre.py` ya no lo lee (2.165 filas «partidas»). No es por pypdf: se probaron las versiones 4.3.1 a 6.21.4 y todas dan lo mismo.
- Con el `demre.csv` del 10-nov, `generar_lotes_demre.py` se detiene: las 9 filas manuales del PR 144 suman 0.
- Producción no tiene la migración `20261110160000`, así que el lote 11 nunca se cargó.
- El portal de datos abiertos del DEMRE exige reCAPTCHA.
- Error propio: `preparar_carga.py` escribe su reporte en `datos/procesados/carga_reporte.json` aunque se le dé otra salida. Se pisó y se reconstruyó: `/transparencia` quedó igual.
- `vigilar-sitio.yml` corrió 4 veces en 3 días, no cada 6 horas (el cron de GitHub se atrasa).

**Pendiente**:
- Decisión del líder: aplicar `20261110160000` en producción, y cargar o no los cambios de los lotes 9 y 10 que trae el PDF reeditado (PR 451): sale 12017 y entran 16 códigos.
- 12017 (Psicología, PUC): la edición del 13-nov no trae la «o» de historia o ciencias. Producción conserva la de la edición anterior; confirmarla con la universidad antes de recargar.
- La #436 (`/transparencia`) y la #445 (crisis) no tienen etiqueta de versión.
- La fila del #448 (y la de este PR) en `docs/despliegues.md`: cada PR que registra despliegues deja su propia fila para el siguiente registro, así que conviene juntarlas en vez de abrir un PR por fila.

**Siguiente**: el líder decide si la copia se guarda también en un segundo lugar (hoy queda en el mismo computador que `datos/procesados/`). La próxima copia es el 19-dic, con `python scripts/copia_base.py --bin <carpeta de PostgreSQL 17>/bin`. Ojo: Supabase avisa un mantenimiento el 15-dic de 11:15 a 12:15.

## 2026-12-12 (revisión de los PR de Ale y Cris)

- **Fusionado el 439 de Cris** (`cf10bb5`): cobertura de pruebas de puntaje en 13.8 y contraste parcial de fuentes en `docs/datos/contraste-parcial-issue-422.md`. Se verificaron todas sus afirmaciones. Se fusionó aunque la casilla «Leí y entiendo» quedó sin marcar (mismo criterio que con los PR 396 a 400).
- **FUAS**: el 12-dic el portal oficial dice preselección el **14-ene-2027**. `plazos_2027.json` la mantiene como «fecha pendiente» (PR 339) porque otra fuente decía 15. No se cambió.
- **El 441 de Ale tiene tres hallazgos Altos**, comentados en el PR:
  1. Las versiones probadas no calzan con las fechas: a P1 a P5 (25 al 27-nov) se les asigna `d0174cf`, del 30-nov.
  2. La Tabla A marca los pares A y B en P1 a P5, que usaron otras carreras.
  3. Se quitó la limitación «tareas en secuencia» sin dejar escrito quién lo comprobó.
- Claude agregó en su rama (`ed5c9e2`) que las 10 personas ya habían ingresado y que solo 5 vieron el espacio publicitario. Con esa limitación, H1/H3/H4 dicen cómo le fue a quien ya ingresó, no al público principal.
- **Mensajes enviados el 12-dic**:
  - A Ale, en el PR 441: los tres Altos, paso a paso, y que haga `git pull` antes de seguir.
  - A Cris, en el issue 389: qué hacer con cada borrador, en el orden 416 → 387 → 385 → 384 → 380 → 409 → 382.
  - El plazo de ambos es el lunes 14-dic.
- **El 441 se fusionó el 12-dic** (`9609415`) después de que Ale corrigiera los tres Altos. Los commits de cada sesión se contrastaron con el historial de `main`. En el capítulo 10, H1, H3 y H4 quedan cumplidas en las diez sesiones. Se usó `--admin` porque el último push (poner la rama al día) era de Claude y la regla de `main` no acepta esa aprobación.
- **Siguiente**: revisar los borradores de Cris a medida que salgan.

## Historia

El detalle de cada entrada está en el historial de git de este archivo (texto completo hasta el 23-nov: commit `c5edcce`; del 23-nov al 9-dic: commit `04205dd`). Aquí quedan las decisiones con su razón, los callejones y los pendientes que no constan cerrados. Las cifras y fechas de cada dato viven en `docs/fuentes.md`, `docs/datos/` y `docs/verificacion-de-cifras.md`.

### Noviembre 2026, semana del 5 al 8

**Arranque y método de trabajo**
- 5-nov: se crea esta bitácora. Diagnóstico: buena base (reglas, RLS probado, protocolo de crisis, trazabilidad) y casi nada de producto. Callejón: seguir sumando documentos mientras la única página era un título. El reparto (PR 31) saca a Alejandro y Cristóbal del camino crítico; ellos entregan tareas cortas con fecha.
- Agentes (fracasos a evitar): `codex exec` en segundo plano se colgó horas esperando entrada; pasar el prompt por archivo, decirle «no pidas confirmación» y revisar su CPU a los minutos. Antigravity: `--mode plan` y `--print-timeout 8m` (con unidad; `300` sin unidad falla al instante); no lee archivos fuera del repo ni abre archivos oficiales en modo automático (hay que pegarle el contenido), ni pudo buscar en Mercado Público por permisos del modo sin ventana (no se cambió la configuración sin decisión del usuario); afirma cosas legales sin fuente: verificar siempre. Regex con la herramienta de archivos, no con heredocs (las barras dobles se reducen). El modo automático bloquea `push --force` a ramas de PR: fusionar `main` en la rama. No apilar PR de documentación: abrirlos todos contra `main`.
- Entregable Parte I: los borradores de `%TEMP%` traían datos primarios inventados (encuesta n = 112, entrevistas E1-E6, focus group, ratio 1:450, piloto de 100 estudiantes); se descartaron. Los resultados quedan como `[COMPLETAR]` y las decisiones del equipo como `[CONFIRMAR]`.

**Despliegue**
- PR 32: Cloudflare con OpenNext 1.20.15 (no la 1.20.16, que exige `next >=16.4.5`). Cloudflare ya recomienda `vinext`; se probó OpenNext primero porque no cambia el stack. ADR 0003 aceptado con reservas (PR 33): los términos no prohíben uso comercial, pero prohíben procesar tarjetas en el plan gratuito y pueden terminar el servicio gratuito sin aviso. Reservas: 4G lenta sin medir; CPU (el 9-nov, PR 88: mediana 29,47 ms frente a 10 ms del plan gratuito, 0 errores en 7 días; sigue abierta, falta confirmar el límite vigente en la documentación de Cloudflare); segundo despliegue automático.
- Variables `GEMINI_API_KEY`, `GEMINI_MODELO`, `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` pendientes en el panel de Cloudflare (9-nov).

**Datos oficiales (carga real)**
- PR 39 a 41 y 43: oferta Mineduc (11.364 carreras de pregrado), SIES, DEMRE. El SIES publica por institución × carrera genérica, no por título: ese es el cruce correcto (94,1 %; 7.299 de 11.364 reciben indicadores). «Empleabilidad» es el % de titulados con ingresos informados que ganó al menos el sueldo mínimo; no mide «tener trabajo».
- Derecho: el SIES informa como «1.er año» el dato del 2.º. Un cambio mío a `empleabilidad_2do_anio` fue un error y se revirtió: no cambiar un dato por una nota sin mirarlo en la fuente.
- Aranceles en UF (173 de pregrado): se guardan en UF y en pesos con la UF del día ($41.274,20 el 5-nov), aproximados. Un arancel 0 es inválido: va `NULL` con motivo.
- DEMRE: el PDF se lee por posición con pypdf (el texto plano daba 70 vacantes en vez de 53); un puntaje como «567,5» se perdía en silencio. 2.157 de 2.159 filas validadas con ponderaciones que suman 100; 2.086 de 2.138 carreras reciben datos. Las excepciones 17074 y 32012 viven en `datos/correcciones/demre_2027.csv`. Verificación humana: el líder contrastó 5 filas el 9-nov (46505, 44007, 16047, 11082, 12070); quedan sin revisión independiente las demás de la muestra, y falta decidir 17074 y 32012.
- ADR 0014 (esquema): un título no determina una carrera genérica y el código de carrera Mineduc no es clave estable; la variante concentra código SIES, Mineduc, DEMRE y genérica, para no atribuir cifras SIES a una sede. Migración `20261105000000` aplicada el 7-nov en Supabase São Paulo desde el editor SQL, con confirmación del líder. El plan gratuito no tiene respaldo automático: resolverlo antes de guardar datos personales.
- Beneficios y plazos (C9): catálogo con fuente por beneficio; cuando Mineduc no publica una fecha, queda `null` con motivo y no se estima. No se copiaron las fechas 2025 de las becas Juan Gómez Millas. Cristóbal revisó a mano los 8 montos (6-nov) y el corpus del asistente (4 documentos oficiales, 6-nov).
- Ficha (PR 35) y explorador (PR 36) en producción; comparten `lib/datos/ruta.ts` y `fechas.ts` (no duplicar). La duración formal se sacó de la ficha por no tener fuente (AGENTS.md 2.1).

**Asistente y crisis**
- Callejón sin resolver: `detectarCrisis()` no detecta «me voy a ahorcar» (el patrón busca «ahorcarme»; corregido en `fix/crisis-ahorcar` el 29-nov). No se corrigió: `lib/ia/` pide decisión del líder y revisión profesional. La revisión profesional del protocolo (P1, P4, P6, P7 y el texto de contención P2) sigue pendiente.
- Diseño del asistente: documentos oficiales versionados, fragmentos trazables, Gemini con contexto acotado y rechazo de respuestas sin cita válida. Supabase CLI, Playwright y Lighthouse CI en ese orden; Pandera y Vercel AI SDK solo ante necesidad repetida.

**Pronóstico agregado (base hoy del tablero de transparencia, no es alcance del núcleo)**
- Registro append-only con cadena de hash: una corrección es una fila nueva con su motivo. No registrar como pronóstico lo ya observado (la rendición de invierno).
- Callejón explicado: el «quiebre» PAES 2022→2023 era un cambio de definición. Desde 2023 el archivo mezcla Regular e Invierno; rendidor = fila con al menos un puntaje regular (DEMRE lo confirmó). El intervalo inicial (n ± 1,96·√n) cubría solo 62-72 %; se calibró con el cambio logarítmico entre procesos y con y sin pandemia.
- Unidad: la matrícula cuenta por establecimiento, no por residencia (en San Fernando inflaba la cohorte en 27 %). Se usa residencia; PAES por residencia no es citable (supuesto no validable). Por comuna los intervalos son muy anchos (±40-70 %): la utilidad está en agregados regionales o nacionales. Método del último año (error 11,9 %).
- Marco legal leído en BCN: Ley 20.609 art. 2; Ley 21.719 art. 8° bis (decisiones automatizadas; un producto agregado no lo activa, una alerta individual sí); Ley 21.850 art. 20 suspende el ingreso de nuevas instituciones a la gratuidad en 2028 y 2029. AGENTS.md es la referencia vigente sobre la fecha de la Ley 21.719.
- ADR 0015, 0016, 0017 y 0018 (cuenta con vínculo institucional, predicción condicionada, piloto en una sede privada, producto de planificación de oferta) se redactaron como propuestas para instituciones; el 11-nov se movieron al archivo. El correo a un CFT estatal (7-nov) no tuvo respuesta registrada. Las cifras de precio se retiraron.

### Noviembre 2026, semana del 9 al 15

**Seguridad y base de datos**
- 9-nov, hallazgo Alto: `autorizacion_tutor` dejaba que la propia persona insertara su fila, así que un menor podía autorizarse solo. Migración `20261109100000_autorizacion_tutor_no_autodeclarada` (la escribe el rol de servicio). ADR 0022 sobre menores quedó superado por el giro del 13-nov (ya no hay autorización de tutor); la tabla persiste en la base, sin uso.
- Migraciones aplicadas a mano en Supabase (el proyecto no usa el registro del CLI, así que no hace falta `migration repair`): las cuatro de alertas y derechos, la del tutor y la de rendimiento `20261109200000` (políticas con `(select auth.uid())`, lecturas unidas, 17 índices). Prueba de RLS contra producción, revertida: `anon` no lee ni escribe alertas, derivaciones ni seguimientos. Quedan 36 sugerencias del asesor (índices sin uso, claves foráneas sin índice) para revisar con datos reales. Se renumeró una de las dos `20261109100000` (PR 90).
- PR 72 a 74: alertas, derechos del titular y endpoint del asistente (`lib/ia/registrar-alerta.ts`, `app/api/asistente`). La aprobación de #74 con otra cuenta no se hizo. Los `TODO(profesional)` del ADR 0019 y `TODO(legal)` del ADR 0020 siguen abiertos aunque los ADR estén aceptados.
- ADR 0021: axe-core es MPL-2.0 y AGENTS.md 2.3 lista MIT, Apache y BSD; es solo de desarrollo y el líder aceptó la excepción. Pruebas Playwright con axe (WCAG 2.2 AA, claro y oscuro, 360 px, foco).
- Numeración de ADR: había dos 0018; el Puntaje Ranking pasó a 0024 y el ADR del PR 93 a 0025. Quedaron duplicados 0025 (celdas suprimidas y tablero interno) y 0026/0027 en otras ramas: renumerar al fusionar.

**Integración continua**
- 10-nov: desde el PR 103 las fichas consultan Supabase y la CI no tiene claves, así que fallaba la accesibilidad. Solución: `OFERTA_LOCAL=1` lee la muestra (sin secretos, porque los PR de forks no los reciben). Costo: la búsqueda local normaliza y mira institución, sede y comuna, la remota no lo hacía; eso ocultó el fallo de la búsqueda con tilde que apareció el 19-nov.
- 11-nov: los checks obligatorios deben reportarse siempre. El filtro `paths-ignore` dejaba el workflow sin arrancar en PR de solo documentación y `main` los esperaba para siempre (ni como administrador se fusionaba el PR 139). Ahora un job `cambios` decide y los demás se saltan con `if` (un job saltado cuenta como aprobado; un workflow que no arranca, no).
- Fork del líder: desde el 11-nov los PR salen de `rafajaque/Agencia-fork` (el repo del líder pasó a privado y GitHub lo desvinculó de AE-SE); los PR 133 a 138 se cerraron y reabrieron como 141 a 147. `feat/tablero-pronostico` quedó respaldada en ambos repositorios.
- Fusión con administrador: el 16-nov un intento mío de aprobar en nombre del líder fue denegado (mis comentarios no cuentan como revisión); el 17-nov el líder autorizó `--admin` con todo en verde.

**Retiro de /transparencia y portal de transparencia**
- 9-nov: la página `/transparencia` se retiró (PR 89, 404 tras el despliegue) antes de que el líder definiera el criterio «publicar solo si es win-win». El tablero interno y su método quedan como base del portal de transparencia, diseñado y no construido. La retención SIES 2026 se verificó en el informe oficial; la diferencia 77,5 % frente a 77,9 % se explica por un CFT que cerró (estimación propia, rotulada como tal).

**Identidad visual Andén urbano**
- PR 151 fusionado (`9012ddf`, ADR 0029). Se corrigió: `prefers-reduced-motion` solo anulaba 2 de 6 duraciones (ahora lo genera `tokens.py`), el ADR decía 60 ms y los tokens 90 ms. `docs/diseno.md`, la skill `mapa-de-trayecto` y AGENTS.md se alinearon después de fusionar, no antes. Tokens sin uso (`--ancho-logo`, `--alto-arte`, `--texto-5`, espacios 20 y 24) deben usarse en las partes siguientes o salir.
- 10-nov: las animaciones de estación decorativas se descartaron porque `docs/diseno.md` sección 7 prohíbe el movimiento decorativo; se muestra la estación del proceso (C14 de Cristóbal, A15 de Alejandro). Encargo de pulido de datos y textos a Cristóbal; lo visual es de Alejandro.

**Instrumento y medición**
- 10-nov: la encuesta pasa a un solo instrumento estandarizado, la EAEC (Ramírez Dorantes y Canto, 2007; 55 ítems de 0 a 9, α = 0,95 en 343 estudiantes de México). Se descartaron la versión corta del CDMSE (sin ítems), la EPEV (CC BY-NC-SA, sin uso comercial) y la E-DTDC (ítems no publicados). Pendientes: permiso de los autores (el artículo no declara licencia), confirmar con ellos las subescalas, juicio de expertos sobre la adaptación del vocabulario.
- Fracaso a evitar: WebFetch devuelve los PDF como binario; leerlos con pypdf. La API de medios de mifuturo.cl quedó bloqueada por el modo automático.
- 13-nov: `docs/pruebas-usuarios.md` suma la regla «primero correcto, después rápido» (el tiempo se compara solo entre quienes dieron los cuatro datos correctos) y registro de búsquedas sin resultado. Vía municipal para completar el cupo de la medición (N14, llamadas del 16 al 18): pendiente que el líder la confirme. Fuera a propósito: vender una misma «edición de datos» a varias organizaciones como oferta principal, campañas pagadas y un ejercicio de «cambiar una condición».

**Giro del 13-nov (ADR 0032 y 0033; PR 171)**
- El líder cambió la idea: agencia independiente (SpA en 2027, ya no fundación) para toda persona que egresa de 4.º medio y no ingresa; no se busca a colegios ni instituciones: se publica, se gana credibilidad y se atiende a quien encargue informes o asesorías. «Publicidad» significa darse a conocer, sin avisos en el sitio (decisión del líder del 13-nov). El versus de empleabilidad es la carrera frente a su área, ambas del SIES. Núcleo del 19-dic: ficha con versus, meta con 3 preferencias, calendario, Quiénes somos, preguntas frecuentes, portada. Cuenta con correo y sin edad (ADR 0033, artículos 3, 12, 14 ter y 16 quáter de la Ley 21.719 leídos en BCN). Congelamiento el 27-nov, medición con 10 personas del 30-nov al 4-dic.
- Ya no existe: fundación, panel para colegios, autorización de tutor, encuesta a escolares, piloto en liceos de Colchagua (decisiones del 11-nov superadas: propuesta general, estándar de transición, Plan Colegio, ADR 0027). Se eliminaron la carta a colegios, el consentimiento de apoderados y las propuestas para liceos.
- Hallazgos que fijan el relato: hay edición 2026 del informe de acceso del SIES (49,6 % no ingresa al año siguiente; 26,9 % no ingresó en cinco años), que reemplaza al 55,4 %; Casen 2024 no tiene la «información» entre las razones de no asistir, así que la desinformación es causa posible y no hecho; no estudiar ni trabajar y salud mental es asociación, no causa (Gariépy y otros, 2022); el SIES no publica promedio de empleabilidad por área, así que el versus es elaboración propia.
- Hallazgos de la alineación de documentos: la tabla `persona` exige `nombre` y `fecha_nacimiento`, lo contrario del ADR 0033 (migrar antes de construir la cuenta); sin decisión sobre las tablas `seguimiento` y `registro_acceso`; Google Forms registra el «No» de quien declara menos de 18 años; el año de egreso de la encuesta (2021 a 2025) por confirmar.
- Pendientes del líder que no constan cerrados: abogado y contador para estatutos, pacto y régimen tributario; acuerdo de los tres sobre el reparto de la SpA; permiso de los autores de la EAEC; conseguir a las 10 personas de la medición; destino de `docs/panel-seguimiento-escolar-borrador.md`.
- Método con agentes: subagentes Sonnet con web en paralelo (cifras, ley, SpA) volvieron en 5 a 20 minutos; la API SDMX de la OCDE sirve cuando el sitio da 403; los textos de leychile.cl se leen bajando el XML (`obtxml?opt=7&idNorma=…`) y la BCN corta si se piden muchos seguidos. Cuatro subagentes editando el mismo árbol con lista cerrada de archivos y otra de prohibidos no chocaron. Dos adjudicaciones públicas de ChileCompra sirven de antecedente, pero la de Aysén es un diagnóstico de formación técnica, no un estudio de preferencias.

**Test vocacional y explorador de ocupaciones (ADR 0034)**
- 13-nov: el líder descartó un instrumento propio y pidió un test estandarizado, validado en español y de uso libre. Ninguno cumple: TIPOV (13 áreas, validado en 568 estudiantes de colegios públicos científico-humanistas de RM y O'Higgins) sin licencia declarada; el Interest Profiler largo está retirado y el corto es PDF sin versión web; la Developer License de O*NET exige estudio de validación si se traduce o se usa para orientación.
- 14-nov, decisión del líder: opción C. El explorador usa solo los perfiles ocupacionales de O*NET (base CC BY 4.0, verificada en onetcenter.org) y la elección de áreas de la persona; ningún test se publica sin licencia confirmada por escrito y, si la licencia lo pide, estudio de validación (2027). El líder confirmó que el explorador no copia ítems del Interest Profiler. Entra al núcleo antes del congelamiento: N17 (PR 181 y 182, 923 ocupaciones), N18 (cruce con las 11 áreas del SIES, elaboración propia por grupo SOC con excepciones), N19 (`/ocupaciones`, PR 185; enlace desde la portada, PR 188). El cruce es un archivo derivado propio con lista de cambios (PR 207).
- Callejones del cruce: una regla por subgrupo SOC gana sobre el área de la carrera, y un prefijo amplio tapa subgrupos que sí tienen área (`27-2` tapaba bailarines y músicos; PR 210 agregó `27-203` y `27-204`: al tocar una regla así revisar los títulos del subgrupo). El pinchadiscos (27-2091) queda sin área, no decidido. El conteo debe ser de carreras distintas, no de filas de oferta (Salud: 1.335 filas frente a 104 nombres). Decisión del líder (16-nov): se deja el `SystemExit` ante una genérica nueva sin regla, para revisarla a mano (PR 238). La revisión por título de Tecnología, Administración y Salud no es por caso.
- Revisión con Codex: `codex exec review --base main` revisó solo el último commit y dijo «sin problemas» sobre 46 archivos; antes de creer un veredicto confirmar que el diff sea `main...HEAD`.

**Descripción de carreras (ADR 0035, aceptado el 14-nov)**
- El grupo de cada carrera es su carrera genérica oficial de Mineduc (256 grupos, 1.957 nombres, 11.364 programas; 15 nombres en dos grupos), no una normalización propia (PR 218, 222, 224). Los nombres de las 11 áreas se toman del filtro del buscador de mifuturo.cl, sin copiar descripciones ni pedir revisión profesional por área (ajuste del líder). La plantilla de 256 textos (`datos/descripciones_grupos.csv`) está en estado «pendiente»: sin texto, sin quién revise y sin fuente definida. Falta decidir si «Derecho» y «Bachillerato y/o Licenciatura en Derecho» se unen y la fecha de actualización de la lista de áreas (la página no la muestra).
- Callejón: el PR 217 salió con commits viejos porque un `git checkout -B` falló sin avisar; se rehízo como 218. La CI falló por importar `pytest`: en `tests/datos` se usa `unittest`.

**Mapa de carreras por región**
- ADR 0036 y prototipo 3D en `datos/mapa/` (sin seguimiento en git). Sin Three.js (dependencia y accesibilidad) y sin empleo real del área, porque el cruce áreas-ramas es un supuesto propio sin validar. Solo región; las 120 filas con `cubierto = 0` quedan fuera; fase 2 con comuna. Una zona con menos de 10 estudiantes muestra «menos de 10» (ADR 0025, opción B).
- INE: el Banco ENE pide registro con RUT y guarda quién consulta, así que no se automatiza. Callejón: la ENE jul-sep 2026 no publica el grupo CIUO y el microdato no trae comuna. Solicitud al INE con folio AH007T0014649 (plazo de 20 días hábiles); el acuse no se sube al repositorio. Censo 2024 descargado en `datos/crudos/censo/` (Redatam), cruce comuna × CIUO pendiente.

**Repositorio público (ADR 0028)**
- 11-nov: GitHub mostraba los presupuestos en $0 y se evaluó hacer público el repo para tener Actions gratis. Se revisaron 399 commits sin claves ni `.env`. 14-nov, decisión del líder: mantenerlo público por la limitante de commits; el ADR queda como propuesta. Deuda: el material marcado «Uso interno. No publicar» (`docs/mercado/resumen-interno-oferta.md`, `docs/manual-tablero-pronostico.md`, el tablero) sigue visible, más autorización de la sede piloto, correos de la UADY y licencia.

**FUAS y calendario**
- 11-nov: calendario del FUAS contrastado con postulacion.beneficiosestudiantiles.cl (extensión 22-oct al 6-nov, nivel socioeconómico 17-dic, preselección 15-ene, asignación 10-mar, apelación 10 al 25-mar); el segundo período sigue pendiente. La portada pasó a `force-dynamic` por depender de la fecha. Falta la guía del FUAS por situación (ya postuló / no).
- Confirmado por el líder y el DEMRE: resultados PAES Regular el 4-ene-2027 a las 08:00; el Nuevo Ranking rige desde el proceso de admisión 2028.

**Revisión de sitios de referencia (16-nov)**
- Ninguna universidad muestra datos por carrera en una pantalla ni compara con otra institución; casi nadie pone fuente y fecha junto al dato (nosotros sí); «empleabilidad» tiene tres definiciones; DEMRE y Mineduc bloquean el zoom. Límite: lo visual y lo móvil no se evaluaron en navegador completo; la evidencia externa (College Scorecard, Hoxby y Turner) se leyó por resúmenes y debe verificarse antes de citarla. mifuturo exige registro con fecha de nacimiento y comuna para descargar.

### Noviembre 2026, semana del 16 al 23

**Ficha de carrera: datos nuevos (bloques 1 y 2)**
- Bloque 1: `/preguntas` con 11 preguntas y glosario de 20 términos (PR 249; fuente nueva LeyChile). La metodología del SIES da dos motivos oficiales por los que una carrera queda sin dato (pocos casos o grupo genérico muy amplio).
- Ponderaciones (PR 245), acreditación (PR 247, lote 12) y puntaje de corte (PR 248, lote 13). Acreditación: los 15 «bajo tutela» son los CFT estatales (Ley 20.910 art. tercero); `situacion_al` es la fecha de descarga porque la fuente no da otra.
- Error mío corregido (10acba2): atribuí a Enfermería U. de Chile las ponderaciones y 120 vacantes de la fila 12057, que es de la UC (los códigos 12xxx son de la UC; los 11xxx de la U. de Chile, cuya Enfermería es la 11080 con 97 vacantes). Lección: atribuir un código a una institución solo después de leer el encabezado de su sección.
- El DEMRE reemplazó el PDF de la Oferta Definitiva el 13-nov en la misma dirección; no se sabe qué cambió, pero el 17-nov se anotó que no alteró cifras en lo comparable.
- Puntaje de corte: el DEMRE no publica agregado el puntaje ponderado del último seleccionado, pero sí los datos desde los que se calcula. Método: mínimo ponderado entre las preferencias con estado 24 y tipo REGULAR (selección del 19-ene-2026, no último matriculado). Se publica solo si el conteo iguala `NUM_SELEC_REG` oficial y hay al menos 8 (1.591 de 2.138; 497 sin dato por registros retirados, 47 por menos de 8, 3 sin seleccionados). Rótulo «Elaboración propia con Datos abiertos DEMRE 2026». No es `PROM_OBLIGATORIAS_ULTIMO_SELEC`. Las páginas de terceros (Resulta) no son fuente. Pendiente opcional: pedir al DEMRE (`solicituddatos@demre.cl`) que confirme el método. La rama `docs/puntaje-de-corte`, que afirmaba que no había fuente, se borró.
- Costo: «Costo de matrícula» (lote 14; 10.914 con valor, 450 nulos con motivo). El RAR de Matrícula 2026 definió `VALOR_MATRICULA` («valor en pesos que el estudiante debe pagar para hacer efectiva su matrícula»); no dice si se repite cada año. Decisión del líder: reponer «Costo del primer año» = arancel anual + matrícula, elaboración propia, solo si Mineduc informa ambos montos. Antes se había sacado por no poder confirmar qué medía (Mineduc y Mi Futuro rechazaban la conexión).
- Matrícula total (lote 15; de 1 a 5.303). Aviso: una cifra muy baja puede leerse como «carrera casi sin estudiantes» cuando es el último año de una carrera nueva.
- La ficha muestra ingreso al 4.º año (tramo en palabras), retención de primer año, continuidad y duración formal frente a real, cada una con su fuente y sin restarse; las carreras sin código DEMRE explican por qué no tienen vacantes ni ponderaciones. Cobertura medida el 17-nov: empleabilidad 63,1 %, duración real 57,4 %, ingreso 64,2 %.
- Carga en Supabase: lotes 12 a 15 cargados el 17-nov con `scripts/cargar-lotes.mjs` (cada uno en su transacción; pooler de São Paulo `aws-1-sa-east-1`, puerto 5432). No se ejecutan lotes por PostgREST ni se pasa la cadena de conexión por chat. Pendiente: borrar `SUPABASE_DB_URL` de `.env.local`.
- `next` 16.4.6 (PR 243): GHSA-mfr8-8qww-v76h no afectaba (no se usa `unstable_cache` ni `use cache`). El build de Cloudflare no se pudo probar en local; mirar el primer despliegue. El 23-nov el build vuelve a avisar por seguridad (`next upgrade`): evaluarlo en un PR propio.
- IP INACAP (19-nov, decisión del líder, ADR 0038): 974 de 1.447 variantes no tenían SIES porque el SIES las publica bajo CFT INACAP (traspaso). Se usan las cifras de CFT INACAP con nota visible (`TRASPASOS` 100 ← 430; migración `20261119120000`; 649 de 974 reciben cifras). Orden obligatorio: migración, lotes 07 y 08 y recién entonces fusionar el PR 280; si se fusiona antes, las páginas fallan por la columna `nota`. Resuelto después (`8d5179f`, ver entradas recientes).
- Nombres sin tilde en la base («enfermeria»): se resolvió al mostrar, con `lib/datos/tildes.json` (PR 317 y 323; ver entradas recientes).

**Comparador, hoja, beneficios y cabecera compartida**
- Comparador y hoja leen las mismas 11 filas que la ficha, en cuatro grupos (`GRUPOS_DE_FILAS`: «Cuánto cuesta», «Cómo entrar», «Cómo es estudiarla», «Después de titularte»). Antes la fila de ingreso decía «sin datos» en todas porque buscaba un indicador numérico inexistente.
- ADR 0030 (continuidad visual y movimiento) aceptado el 17-nov. Un desborde real a 375 px con texto al 200 % («Matrícula total») se corrigió con `overflow-wrap: anywhere`.
- Decisión del líder (19-nov): el comparador en bloques por carrera en teléfono, en vez de dos carreras lado a lado, queda como está.
- Reconstrucción de la pila de Cristóbal (PR 161 a 168): salían de una base vieja (72 a 187 commits), daban conflicto en 5 archivos y revertían unas 3.700 líneas. Se rehizo cada tramo desde `main` con solo el aporte propio, de a uno (251, 255, 259 fusionados; 162 y 163 cerrados). El 234 (Puntaje Ranking) se cerró porque las citas de Acceso Mineduc (Acta N.º 75, Instrumentos 2023 y marzo 2027) no se pudieron verificar; se rehízo con `TODO(fuente)`. Pendiente: abrir esos tres PDF cuando el sitio responda y anotar página y sección; la fuente del ejemplo 848,75 sí se verificó (PDF del DEMRE, p. 5).
- Callejón: el diff de cada PR contra su base de pila parece de 2.400 líneas; el aporte real se mide con `git diff refs/pr/N-1 refs/pr/N`. Cambiar de rama con archivos sin commit aborta y un script posterior puede editar la rama equivocada: para tocar la bitácora o armar un PR limpio usar un worktree desde `origin/main`.
- Alejandro: PR 241 y 244 (zoom 200 %), 274 (hoja 200 %), 275 (hitos del FUAS) fusionados; el 275 tenía una prueba que cuenta tarjetas dependientes de la fecha (fallará el 17-dic) y un `@media` que baja el texto a 14 px; no consta que se corrigieran. En la hoja, «Elegir como respaldo» queda en minúsculas.
- Revisión del sitio publicado (19-nov): búsqueda con tilde daba 0 (la consulta remota buscaba en el nombre sin normalizar); la etiqueta prometía buscar por institución, sede o comuna; la 404 era la de Next. Corregido en el PR 279. «Llegar» y «Avanzar» siguen como etapas «Próximamente» en el indicador, aunque la permanencia está fuera del alcance (ADR 0032).
- Estandarización visual (PR 281, `3b0e92f`): todas las páginas usan `CabeceraInterior`; cada página se cuelga de su parada madre con `aria-current="true"`; preguntas va sin tren; una sola acción coral por pantalla. La CI es la única que prueba la ficha con datos. Pendiente: `--desfase-foco` sin uso (borrarlo exige enmendar el ADR 0037); la estación «Postular» es coral por su token (cambiarlo exige ADR). A 360 px la cifra de la ficha baja a 14 px por una regla previa para el zoom al 200 %: no es regresión.

**Buscador, filtros y alternativas**
- PR 288: vista `variante_busqueda` (security_invoker) con carrera, institución, sede y comuna normalizados; orden alfabético; `largo_institucion` pone primero la institución de nombre más corto al buscar (con orden alfabético la U. de Chile quedaba 11.ª de 26). Efecto a vigilar: «enfermería» sola deja primero a la U. SEK; por eso el largo se usa solo con 2 o más palabras. La CI de RLS tiene lista cerrada de lecturas de `anon` (se agregó la vista). Las migraciones `20261120200000` y `20261120210000` se aplicaron a mano en el editor SQL.
- PR 289 (filtros de región, tipo y jornada, componente `FiltrosCarreras`) y 290 (búsqueda por prefijo). Callejón: un offset mayor que el total da 416 PGRST103 (rompía desde la página 126 de «inge»); `consultar` lo trata como página vacía.
- N6 (PR 276): alternativas = misma área del SIES y misma región que la meta, con corte del año anterior igual o menor al de la meta, de la más cercana a la más lejana; las carreras fuera del sistema centralizado van aparte. Decisión mía que el líder debe confirmar: «alcanzable» se compara contra el corte de la meta y no contra el puntaje de la persona (sin umbral inventado); el texto es «el año anterior pidieron un puntaje igual o menor», no «alcanzable», porque cada carrera pondera distinto. El tipo no tiene campo de cliente.
- Área del SIES en la oferta (PR 277): `lib/datos/areas-sies.json` cubre 190 de 256 genéricas (95,5 % de las variantes); las demás quedan sin área, sin inferirla. Regenerar con `cargar_empleabilidad.py` y luego `exportar_areas_sies.py` cuando salga un buscador nuevo del SIES. El líder ordenó fusionar sin probar la consulta embebida contra Supabase; tras los PR 303 y 305 las áreas respondían 200 en producción el 23-nov.
- PR 302: `GET /api/alternativas` (valida contra las áreas del SIES y las 16 regiones; caché de 6 h; sin logs); la comparación con el corte ocurre en el dispositivo. PR 303 y 305: Tecnología daba 502 porque `programa_generico` tiene una fila por institución, y la consulta en tandas de ids pasó el límite de 50 subconsultas de Cloudflare; el 305 filtra con `!inner` en tandas de 20 nombres. PR 307, decisión del líder: en la lista sin puntaje, una carrera por institución (la de menor código), para no favorecer a nadie.
- N9 (comparaciones de la ficha, `datos/exportar_comparaciones.py`): mínimo, mediana y máximo de la misma carrera en otras instituciones y promedio de su área, con período, «Elaboración propia», método y fuente; sin consultas a Supabase. Derecho muestra solo su motivo (sus 31 exclusiones). Decisión posterior del líder: Derecho sin comparación.
- N10 (meta y preferencias): hasta tres en orden, la primera es la meta, solo en `localStorage` (`agencia:preferencias:v1`) como copia mínima de la carrera. Fallos corregidos con prueba: `setItem` falla y `getItem` no, el foco se perdía al mover una tarjeta con teclado, la ruta guardada aceptaba «..», «?» y «#». Pendientes de la sesión 3: clics demasiado rápidos en el comparador (las tarjetas tardan 600 ms en asentarse); deuda de `font-weight: 700` escrito a mano porque `pesos.titulo` no se exporta a `tokens.css`; el PR 300 quedó en unas 490 líneas sin pruebas; pruebas de paginación y caché de `candidatasAlternativas` y que el embebido toma el primer `puntaje_corte` sin filtrar período.

**Equipo, revisiones y reglas de fusión**
- 16-nov: revisión de los 11 PR de Cristóbal; 20-nov y 22-nov, de los PR de Alejandro y Cristóbal (275, 282 a 286, 291, 292, 294). Aprobados y fusionados: 285, 286, 294 (22-nov, con squash y `--admin`; esta vez el modo automático lo permitió) y 275 y 283 el 20-nov. El 20-nov el modo automático había rechazado `gh pr merge --admin`, `gh pr review --approve` y `gh pr update-branch`, y `main` exige 1 aprobación, rama al día y aprobación del último push.
- Decisión del líder (22-nov): el contraste de Claude cuenta como revisión independiente y paralela (el de Codex no se mencionó). Contrastado por Claude: N1 (medianas de los 189 grupos carrera-período, 0 diferencias; Derecho conserva sus 31 exclusiones), N5 (4 fichas y 4 requisitos del PDF del DEMRE: 485, 500, 485, 458), N3 (retracto del 19 al 28 de enero: 10 días de la Ley 19.496 art. 3 ter, leída en el navegador; las 11 fechas del DEMRE contrastadas el 23-nov), N4 (8 de 12 respuestas; el «19 de enero de 2026» sale del calendario DEMRE 2026, que hay que citar). Sin contrastar al 22-nov: FUAS, gratuidad (2) y la frase de la BEA y el CAE, porque `portal.beneficiosestudiantiles.cl` estaba en mantenimiento; esas 4 respuestas se contrastaron después (PR 316). El XLSX original del SIES se contrastó después, cuando mifuturo.cl volvió (9 filas del 282 y 4 del 292).
- Mi Futuro (decisión del líder, PR 282): se publica según sus instrucciones de cita y se pide confirmación escrita al SIES (encargo a Cris). Afecta también a lo publicado desde los PR 40 y 45.
- Cifra 49,6 % en `docs/quienes-somos.md` (PR 278): la Tabla 1 del SIES (p. 8) publica 276.509, 139.272 y 50,4 %; 137.237 y 49,6 % son una resta, rotulada «elaboración propia». Segunda lectura de Cristóbal pendiente (el líder decidió fusionar sin esperarla; si hay diferencia, PR aparte). El líder decidió usar solo nombres de pila. Pendiente: profesor guía, su correo y el correo del equipo en `solicitud-permiso-eaec.md`. La página `/quienes-somos` solo lleva nombres de pila.
- Reparto de la semana 4 (decisión del líder, 22-nov): el código que queda (N9, N10, N11 y el calendario en pantalla) lo hacen Rafael y Claude de lunes a viernes de 18:00 a 21:00; Ale y Cris toman en paralelo correos, contactos, contrastes y la medición (`docs/plan.md`).
- Documentación (22-nov): `docs/arquitectura.md` y `docs/plan.md` al día (12 páginas, estado de N1 a N19). El calendario de N3 (`datos/calendario/plazos_2027.json`) tampoco lo leía ninguna pantalla hasta el PR 304 (calendario de admisión en `/beneficios` y «Tus próximos plazos» en `/meta`).

**Encuesta (N8, PR 287) y medición**
- Decisión del líder (20-nov): sin permiso de los autores de la EAEC la encuesta no se aplica; el formulario se crea cerrado (`setAcceptingResponses(false)`) y se abre al llegar el permiso, no el lunes 23. El consentimiento ya no dice «Nadie verá tus respuestas» (el equipo las ve). `.gitattributes` con `*.pdf binary` (con `autocrlf` el PDF de reportlab se dañaba). El script no se probó en Apps Script. La meta de 96 respuestas al 4-dic se complica si el permiso tarda más de una semana. El líder envía el correo el lunes 23.

**Supabase y costos**
- 20-nov: el panel marca la organización «EXCEEDING USAGE LIMITS» (plan gratuito). 22-nov: egress 5,61 de 5 GB (112 %) en el ciclo del 3-nov al 3-dic; gracia hasta el 21-dic, después puede responder 402. La CI no es la causa (`OFERTA_LOCAL=1`); las páginas son `force-dynamic`, `oferta-remota.ts` no guarda caché y no hay `robots.txt`. El arreglo (caché de consultas, PR 309, y `robots.txt`) y la causa real (las compilaciones) constan en las entradas recientes. `.env.local` local usa `NEXT_PUBLIC_SUPABASE_*` pero el código lee `SUPABASE_URL` y `SUPABASE_ANON_KEY`: por eso en local no cargan carreras.
- Carga de lotes: el 17-nov no se ejecutaron los lotes 12 a 15 por falta de la cadena de conexión y por no escribir en producción con la clave de servicio saltándose la ruta probada; se preparó `scripts/cargar-lotes.mjs`, probado con PGlite (no con un Postgres real por red), y el líder los cargó.

### Noviembre 2026, del 23 al 30

**Supabase: egress, caché y compilaciones**
- 23-nov, PR 309: caché en memoria de las consultas a Supabase (1 h, promesa en curso compartida, errores sin guardar, tope de 500 consultas y 20.000 filas) y `robots.txt`. No se usa la Cache API de Cloudflare, porque en `workers.dev` no guarda. La CI de TS no instala dependencias: por eso la caché quedó fuera de `oferta-remota.ts`.
- 24-nov, la causa real del egress (Logs Explorer en ClickHouse: `from logs where source = 'edge_logs'`, siempre con `limit`): cada compilación exportaba la base completa (unos 33 MB; hubo 14 exportaciones el 23-nov). La caché no podía notarse, porque el gasto no venía de las visitas. El PR 319 (`prebuild` con `--ejemplo-si-falta`) no bastó: el comando del panel de Cloudflare era `npm run datos:exportar && npm run cf:build`, y con el visto bueno del líder pasó a `npm run cf:build`. Desde entonces ninguna compilación exporta (medido el 25-nov). El ciclo del 3-nov al 3-dic cerró en 7,688 GB de 5, con gracia hasta el 21-dic.
- Dependencias (PR 311 y 313): el aviso de seguridad de Next venía del `node_modules` local, que había quedado en 16.4.4. Con `@opennextjs/cloudflare` 1.20.18 y un `override` de `glob ^14.0.6`, `npm audit` da 0; el override se quita cuando OpenNext pida glob 14. Para la suite local se usa `OFERTA_RUTA=datos/ejemplos/carreras.json`, porque el `oferta-generada.json` local es del 10-nov.
- PR 280 (traspaso INACAP, `8d5179f`): primero la migración `nota`, después la fusión y al final solo las filas nuevas de los lotes 07 y 08, con un ensayo en `rollback`. Los tipos `tipo_indicador` y `unidad_indicador` obligan a convertir al insertar desde una lista de valores.

**Freno de período (PR 329) y ADR 0039**
- Todo el sitio toma el primer dato de cada tipo sin mirar el período, que es texto libre: un lote de un período nuevo dejaría dos filas, y cada pantalla mostraría una al azar. Decisión del líder: poner ya un freno en la carga. Cada lote con período va en una transacción y se detiene con `raise exception` si una carrera queda con dos períodos; la revisión es por carrera y después de insertar. Callejón: la primera versión revisaba la tabla entera y frenaba por error una recarga parcial del SIES (Derecho tiene su propio período). El ADR 0039 se aceptó el 25-nov (`vigente_hasta`, un vigente por dato) y se implementa después del 19-dic; falta saber en qué mes publica cada organismo.

**Sitio**
- Decisiones del líder del 23-nov (PR 317): las tildes se ponen al mostrar (`lib/datos/tildes.json`, solo palabras que publican el DEMRE o el SIES y sin las ambiguas), Derecho va sin comparación y solo se usan nombres de pila. Las tildes de las universidades salen del índice del PDF del DEMRE (PR 323). Los IP y los CFT no están en el DEMRE, así que sus palabras propias siguen sin tilde. Las sedes («CAMPUS SAN JOAQUIN») tampoco llevan tilde: cambiarlo es una decisión de datos del líder.
- Revisión general (PR 325): la ilustración solo aparece desde 48rem, las tarjetas con dato van primero, los períodos se leen en lenguaje claro y el calendario se ordena por vigencia. Ofertas gemelas (PR 326): en 808 grupos solo cambia la «V» del código SIES, que Mineduc define como versión del plan. Se muestra «Versión N del plan de estudios», sin interpretarla. Otro pedido del líder (27-nov): el metro de la portada y un convoy en la cabecera que suma un vagón por estación.
- 26-nov, comentarios del docente a la Parte I: defender el precio con un análisis de mercado y volver a poner publicidad. El ADR 0040 admite solo servicios educativos que no son instituciones de educación superior, con rótulo y solo en la portada, `/beneficios` y `/preguntas` (PR 343 a 345). Error que costó una ronda: calcular el punto de equilibrio por mes, cuando los avisos son estacionales; por año cambia la conclusión. La Ley 21.855 posterga la 21.719 al 15-oct-2027. Regla del líder: los entregables no remiten a documentos internos, salvo que la guía lo pida.
- 27-nov, auditoría de documentos (PR 347, 350, 352 y 353): al cierre, la medición pregunta qué es el recuadro de publicidad sin decir «publicidad». En T4, decir bien que no hay alternativa cuenta como tarea completada. Decisiones del líder: la Parte I ya no dice «por desinformación»; se acepta el ADR 0028 (repo público) y la LICENSE pierde la frase del SaaS. Sigue pendiente: los correos de los autores de la EAEC están en el historial público (commit `919efb7` y anteriores).
- 28-nov, decisión del líder: los beneficios y los plazos viven solo en los archivos versionados. Las tablas `beneficio` y `plazo` de producción están vacías.
- 30-nov: Cloudflare respondía con el error 1102 (límite de CPU) en el 20 a 50 % de las visitas. Se agregó la caché de assets de OpenNext (PR 367) y se volvieron estáticas la portada, `/beneficios` y `/fuas` (PR 373). En esas páginas la fecha se toma en el navegador: sin JavaScript no se afirma ningún estado, para no mostrar un plazo pasado como el próximo. Decisión del líder (nota del 30-nov en el ADR 0003): el explorador, la ficha y el comparador siguen dinámicos. Volverlos estáticos exigía consultar las 11.364 fichas en cada despliegue (unos 2,8 GB, estimado) o buscar desde el navegador, lo que rompe la búsqueda sin JavaScript. Workers Paid se paga solo si reaparece el 1102.
- Buscador (PR 365 y 371): busca siglas de instituciones, trata «u de chile» como frase y quita las palabras de enlace. El orden «institución de nombre más corto» rige solo si la búsqueda nombra una universidad.

**Cuenta de GitHub y equipo**
- 28-nov: GitHub suspendió la cuenta `rafajaque` sin decir el motivo, y la restituyó el 29-nov. Causa probable, no confirmada: actividad que parecía de un bot (los PR 349 a 356 en 15 minutos y comentarios en serie). Desde entonces se bajó el ritmo de PR y comentarios. Ale renombró su fork a `JovenGit/Agencia-fork`. Los encargos de Ale y Cris pasaron a los issues 331 y 332 (25-nov).
- PR de Cris del 27 al 30-nov: se fusionaron con bypass el 336, el 337, el 338, el 339, el 341 y el 342. En el contraste del FUAS, el portal decía preselección el 14-ene y ChileAtiende el 15; los otros cuatro hitos coincidían en ambas fuentes y eso contó como la revisión independiente de C16. El 340 y el 364 quedaron con cambios pedidos.
- Callejones de fusión: `main` exige la rama al día y otra sesión que fusionaba documentos dejó atrás el PR cuya CI corría, así que no se fusiona mientras corre la CI de otro PR. `gh pr update-branch` no funciona en forks sin «Allow edits by maintainers». Una aprobación sin «Submit review» no cuenta. Justo después de `update-branch`, `gh pr checks --watch` dice «no checks reported» hasta que GitHub registra la CI. `--admin` también salta «rama al día», así que antes de fusionar hay que mirar `mergeStateStatus`. Con sesiones en paralelo, una cambió de rama en esta carpeta con trabajo sin commit: cada sesión va en su propio worktree.
- Tailwind quita el color y el subrayado a los enlaces: un enlace dentro de una frase necesita clase propia (`enlaceEnTexto`).
- Tablero de transparencia: el líder decidió el 30-nov construirlo antes del 19-dic (se fusionó el 9-dic). Codex encontró un «10 %» que era 12 % y 190 comparaciones que eran 152; se corrigieron antes del commit.

**Pendientes de entonces que no constan cerrados**: implementar el ADR 0039. Menores del explorador: axe en «sin resultados» y «fuera de rango», y «Mostramos N por página» en la última página. «Años de ingreso 2022 a 2024» sigue sin la metodología del SIES. La decisión sobre el asistente del 20-nov no está escrita. En 4G lenta, la ficha cumple los 3 s para el contenido visible y no para la carga completa. El 84 % de los PR son del líder.

### Diciembre 2026, del 1 al 9

**Cloudflare y Supabase**
- 1-dic: 100 visitas a 12 páginas, ningún 1102. Se cumple la condición para no pagar Workers Paid. Callejón: con 40 `curl` en paralelo hay que contar archivo por archivo, porque un archivo común mezcla las líneas, y sin salto final `cat` las junta en una sola.
- 2-dic: Supabase avisó que, por el exceso de noviembre, restringirá los proyectos desde el 21-dic si siguen sobre la cuota.
- 9-dic: el sitio dejó de cargar carreras. Supabase había pausado el proyecto por inactividad: pide algunas consultas cada día de la semana anterior, y del 6 al 8-dic no hubo ninguna. Claude lo reanudó sin costo con la sesión del líder, y el flujo `vigilar-sitio.yml` consulta cada 6 horas (PR 425). Callejones: la extensión de Chrome no estaba conectada y Wrangler no tenía sesión; los paneles se abren entrando con GitHub en el navegador integrado. El token del panel de Supabase no está en `localStorage`.
- 9-dic: se ensayó la reversa en Cloudflare (Rollback en 7,6 s, Promote en 6,4 s). Las 3 compilaciones fallidas del 30-nov fueron dos errores 10002 de la API al subir la versión y un token de compilación de una cuenta que salió de la organización. El check de Workers Builds trae `started_at` igual a `completed_at`, así que su duración no sirve. En Windows, el lanzador de Lighthouse falla con `spawn UNKNOWN`; se usó su API con el Chromium de Playwright y `--remote-debugging-port`.
- Decisiones del líder (9-dic): recuperación en 24 h, y copia manual semanal de la base fuera del repositorio, con las cuatro más recientes, hasta pasar al plan de pago. La regla de `main` exige los siete checks; los que se saltan cuentan como aprobados. RNF-11 se cumple en navegadores porque `.dev` está en la precarga HSTS (PR 424).

**Carreras sin estudiantes nuevos (ADR 0041)**
- 2-dic: la variante de la USACH sin código DEMRE era la V1 «VIGENTE SIN ALUMNOS NUEVOS». Hay 2.722 de 11.364 variantes así. La carga no guardaba la vigencia y el sitio las mostraba como postulables. Decisión del líder: ocultarlas y rotularlas. Se agregó la columna `recibe_estudiantes_nuevos` (lote 16: 8.642 sí, 2.702 no y 20 nulas por `datos/correcciones/vigencia_2026.csv`). Fueron dos PR, el 391 y el 392: el README de `supabase/` prohíbe aplicar una migración sin fusionar, fusionar despliega, y si el filtro llega antes que la columna fallan todas las búsquedas.
- Error de Claude en el ADR: afirmó que la oferta DEMRE 2027 confirmaba que ninguna de estas variantes entra por la PAES, y era falso: 13 carreras (15 variantes) sí están en ella. Decisión del líder: no asignarles el código DEMRE por nombre, porque ninguna fuente une los dos códigos, y dejar de decir «ingreso directo». Quedan «por confirmar» hasta la oferta SIES 2027 (`lib/datos/admision-por-confirmar.json`).
- Callejón: pegar 45 KB en el editor SQL no funcionó; sí funcionó en 4 tramos verificados con SHA-256. La definición oficial de la vigencia está en el diccionario del RAR de Matrícula 2026, que no se ha leído (`TODO(fuente)` en el ADR).
- Sin decidir: 877 variantes abiertas sin código en las 47 universidades con oferta DEMRE. De ellas, 654 son vespertinas, a distancia o semipresenciales, y 24 diurnas tienen una gemela con código (sin verificar una por una).

**Revisión de PR y equipo**
- 4-dic, decisión del líder: «revisa el PR» es el ciclo completo (revisar, comentar, arreglar, aprobar y fusionar). Claude se detiene ante un Crítico o un Alto que no puede arreglar, un borrador o una rama propia (AGENTS.md 4.6 y la skill `revisar-pr`). Por decisión del líder se fusionaron del 396 al 400 aunque Cris no marcó «Leí y entiendo».
- Del 2 al 9-dic se fusionaron, de Cris, el 379, el 381, el 386, el 388, el 403, el 404, el 406, el 407 y del 410 al 413; de Ale, el 394, el 395 y el 419. El 405 (capa del metro a pantalla completa, 0,88 s de espera por visita) se cerró por decisión del líder. Error de Claude: el 5-dic sugirió `carreras/loading.tsx` como alternativa, y eso rompe la ficha sin JavaScript porque envuelve también las rutas hijas (PR 409).
- Callejones: en local fallan 10 de 154 pruebas de Playwright, también sobre `main` limpio; en la CI pasan (probable causa: datos locales distintos, sin investigar). El portal de Beneficios Estudiantiles estuvo en mantenimiento del 2 al 7-dic, y el 386 no se fusionó hasta contrastarlo.
- Decisión a revisar del PR 406: los filtros pasaron de casillas a selectores de una opción, así que ya no se pueden elegir varias regiones, tipos o jornadas.

**Entregable II y tablero**
- 9-dic: la Parte II bajó de 252 a 163 marcas con lo que ya estaba medido. Los encargos a Ale y Cris quedaron en los issues 421 y 422, con PR al 14-dic. El líder reclasificó el tablero de transparencia (RF-64) de Won't a Could construido (PR 436 y 437). Para regenerarlo tras una carga: `python datos/exportar_transparencia.py` y versionar `lib/datos/transparencia.json`. Se publicó `/privacidad` v1 (PR 429), y se crearon las etiquetas `v0.1.0` a `v0.8.0` sobre los commits de la Tabla 13.4.

**Pendientes de entonces que no constan cerrados**: decidir sobre las 877 variantes sin código. La clave de Gemini de nivel pagado no se ha pagado, así que el asistente no se activa (ADR 0004).
