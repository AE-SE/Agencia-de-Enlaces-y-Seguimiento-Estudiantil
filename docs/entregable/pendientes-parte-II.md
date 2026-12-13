# Pendientes del Entregable Parte II

> **Estado al 13 de diciembre de 2026.** Quedan 110 marcas `[COMPLETAR]` en 84 líneas (eran 133 en 102 líneas el 12-dic). **Cerrado el 13-dic:** gasto real $0 sin dominio .cl (8.6, 9.5, 11.4, 11.7); presentan los tres (10.11, 11.11); sin límite de trabajo en curso (12.9); proyección de 10.10 con los resultados de 10.7 a 10.9; respaldo y plazo de conservación (13.17). Lo que depende de 2027 o de la asesoría legal (fecha de inicio, representante legal, sesión de la cuenta, RF-53 y Tabla 12.34) pasó a pendiente explícito con quién y cuándo, sin marca. La lista vigente por persona está en el issue 421 (Alejandro) y el issue 422 (Cristóbal), con plazo al lunes 14 de diciembre. Lo de Rafael, abajo. Las tablas que siguen son del 30 de noviembre y sus números de línea ya no coinciden.
>
> **Rafael:** horas y captura fechada del tablero (8.2, 9.3, 12.7, 12.9); canal de contacto de `/privacidad` y validación legal (RL-02); consentimientos (Anexo 10.A); docente tutor, fecha y medio de envío del guion, reparto y ensayo del pitch y del resumen ejecutivo (10.10, 10.11, 11.11); aporte de cada socio (11.10); acta de aceptación (13.23). Con asesoría legal: 12.16. **Cerrado el 9-dic:** `/privacidad` publicada, etiquetas `v0.1.0` a `v0.8.0`, etiquetas de severidad y plantilla de defecto, registro de despliegues (`docs/despliegues.md`), los siete checks obligatorios en `main`, RNF-06 medido y ensayo de reversa (7,6 s). Además: desglose de Supabase del 24-nov y cierre del ciclo, registro de pruebas de 0.7.0, incidencias al 4-dic, prueba de red de la publicidad y borrador del procedimiento de incidentes. Decididas el 9-dic: recuperación en 24 h, copia manual semanal (cuatro más recientes) y R4 sin encargos. Lighthouse en la ficha medido el 9-dic. **Cerrado el 12-dic:** restauración de prueba en un PostgreSQL local, 17 min 11 s, base igual a la de producción (13.17; `docs/datos/restauracion-prueba-2026-12-12.md`), y primera copia semanal con `scripts/copia_base.py`. **Desde el 9-dic, Rafael hace la copia semanal de la base: `python scripts/copia_base.py --bin <carpeta de PostgreSQL>/bin`.**

Actualizado el 30 de noviembre de 2026 sobre la rama `test/rf18-aviso-admision-directa`, a partir del registro de `claude/completar-parte-ii-7fbdc3`. Documento interno del equipo: no se entrega.

Quedan **211 líneas** con marca `[COMPLETAR]` en `Entregable_Parte_II.md` (303 marcas; antes de esta corrección eran 212 líneas y 304 marcas). Ninguna se puede cerrar sin un dato o una decisión que no está en el repositorio ni en una fuente pública:

- **(c) Datos del equipo** (181 líneas): resultados de la medición del 30-nov al 4-dic, capturas del tablero, facturas, horas, pruebas manuales, firmas.
- **(d) Decisión del líder o de la asesoría legal** (23 líneas).
- **Leyenda** (7 líneas): frases que explican qué significa la marca; se retiran al final.

Las celdas sin detalle de los capítulos 10, 11 y 13 se llenan todas con el registro de la medición (Anexo 10.A, hoja de registro) y, en dinero, con las facturas.

## Cerradas o acotadas en esta pasada

| Línea (en `main`) | Qué se hizo | Base |
|---|---|---|
| 3522 | Cobertura añadida: cinco casos en pantalla para el aviso de admisión directa (RF-18); la ejecución queda en la integración continua del pull request | `tests/accesibilidad/admision-directa.spec.ts` |
| 345 | Cerrada: el umbral de 4 GB se calcula sobre el límite de 5 GB que mostró el panel de Supabase el 24-nov | Registro del 24-nov |
| 3550 | Cerrada: era una marca puesta por error en el encabezado de una tabla | Texto |
| 3623 | Acotada: el ensayo ya se hizo el 26-nov (código ENSAYO); falta lo demás | `docs/ensayo-registro-medicion.md` |
| 3756 | Cerrada: se reescribió el procedimiento de restauración, que decía cargar con `cargar-lotes.mjs` desde una base vacía, y el script se niega | `scripts/cargar-lotes.mjs`, `docs/datos/carga-lotes.md` |
| 3749, 3722, 1846, 3522, 3579, 3732, 3792 | Acotadas con evidencia (ver informe) | Repo, Cloudflare, sitio publicado |

## (c) Datos del equipo

| Cap. | Línea | Marcas | Qué falta | Quién lo tiene |
|---|---|---|---|---|
| 8 | 141 | 1 | horas registradas en el tablero, las trae Rafael | Rafael Jaque |
| 8 | 156 | 1 | horas registradas en el tablero, las trae Cristóbal | Cristóbal Rojas |
| 8 | 171 | 1 | horas registradas en el tablero, las trae Alejandro | Alejandro Tapia |
| 8 | 412 | 1 | horas reales hasta la fecha, las trae cada integrante | Rafael Jaque |
| 8 | 500 | 1 | valores observados de K1 a K5 al 4 de diciembre, y gasto real de noviembre y diciembre de 2026 según la facturación de los proveedores, los trae Rafael | Rafael Jaque |
| 9 | 594 | 1 | cuántas personas se confirmaron, de dónde sale, quién lo trae (Alejandro Tapia) | Alejandro Tapia |
| 9 | 672 | 1 | desglose del panel de Supabase, lo trae Rafael Jaque | Rafael Jaque |
| 9 | 780 | 2 | sin captura del tablero | Rafael Jaque |
| 9 | 783 | 4 | Cristóbal Rojas compara los conjuntos cargados con la publicación oficial vigente | Cristóbal Rojas |
| 9 | 784 | 4 | facturas de los proveedores, Rafael Jaque | Rafael Jaque |
| 9 | 788 | 1 | captura fechada del tablero, Alejandro Tapia | Alejandro Tapia |
| 9 | 844 | 1 | facturas de noviembre de Cloudflare, Supabase y dominio, para confirmar que el gasto fue $0; Rafael Jaque | Rafael Jaque |
| 9 | 859 | 1 | cuántas personas hay confirmadas al 27-nov | Rafael Jaque |
| 9 | 861 | 1 | lectura de Usage al 4-dic | Rafael Jaque |
| 9 | 863 | 1 | cuántas de las 10 personas lo tomaron como contenido del sitio | Rafael Jaque |
| 9 | 885 | 2 | lectura de K4 con el registro de cargas, Cristóbal Rojas | Cristóbal Rojas |
| 9 | 887 | 2 | Alejandro Tapia, al 27-nov | Alejandro Tapia |
| 9 | 888 | 2 | facturas | Rafael Jaque |
| 9 | 914 | 1 | sin encargos al cierre de 2026 | Rafael Jaque |
| 9 | 986 | 2 | Alejandro Tapia y Cristóbal Rojas, hasta el 4-dic | Cristóbal Rojas y Alejandro Tapia |
| 9 | 992 | 1 | transcribir aquí el registro completo; la Tabla 9.5 trae el extracto de 12 entradas | Rafael Jaque |
| 9 | 993 | 1 | Alejandro Tapia | Alejandro Tapia |
| 10 | 1097 | 1 | dirección del sitio probado, versión o commit, fechas por sesión, dispositivo y navegador; quién lo trae: Alejandro Tapia, desde el registro de las sesiones | Alejandro Tapia |
| 10 | 1113 | 2 | n | Alejandro Tapia |
| 10 | 1118 | 3 | n | Alejandro Tapia |
| 10 | 1135 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1141 | 3 | n de 40; fuente: Tabla B del registro | Alejandro Tapia |
| 10 | 1142 | 3 | mediana oficiales, mediana con el sitio, % de reducción; fuente: Tabla A | Alejandro Tapia |
| 10 | 1143 | 3 | n de 10; fuente: T2 de la Tabla B | Alejandro Tapia |
| 10 | 1144 | 3 | n de 10; fuente: T4 de la Tabla B | Alejandro Tapia |
| 10 | 1151 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1152 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1153 | 3 | n | Alejandro Tapia |
| 10 | 1154 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1155 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1156 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1164 | 3 | de n | Alejandro Tapia |
| 10 | 1165 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1166 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1167 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1169 | 4 | lista con evidencia anónima | Alejandro Tapia |
| 10 | 1191 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1192 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1193 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1194 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1195 | 1 | obtenido o no; si no, la encuesta no se aplicó | Alejandro Tapia |
| 10 | 1201 | 3 | de 2 | Alejandro Tapia |
| 10 | 1202 | 3 | de 1 | Alejandro Tapia |
| 10 | 1203 | 3 | de 1 | Alejandro Tapia |
| 10 | 1204 | 3 | de 1 | Alejandro Tapia |
| 10 | 1218 | 1 | un párrafo por hipótesis que diga qué muestran los datos frente al criterio; lo trae Alejandro Tapia, lo revisa Rafael Jaque | Rafael Jaque y Alejandro Tapia |
| 10 | 1222 | 1 | confirmada, refutada o parcial, sin rodeos. Una hipótesis parcial se escribe como tal: por ejemplo, «H1 parcial: 28 de 40; las tareas T3 y T4 concentran las dudas», con los números reales | Alejandro Tapia |
| 10 | 1234 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1235 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1236 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1237 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1238 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1239 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1243 | 1 | tabla con gravedad, problema observado, cambio realizado, rama o pull request, estado (corregido, aplazado con motivo o descartado); lo trae Alejandro Tapia | Alejandro Tapia |
| 10 | 1263 | 1 | declarar si se aplicó y con cuántas personas | Alejandro Tapia |
| 10 | 1275 | 1 | resultado de H1 a H4 | Alejandro Tapia |
| 10 | 1276 | 2 | meses o versiones | Alejandro Tapia |
| 10 | 1277 | 1 | qué dudas dejó | Alejandro Tapia |
| 10 | 1282 | 1 | confirmar o ajustar según el resultado de H3 | Alejandro Tapia |
| 10 | 1307 | 1 | fecha y medio de envío del guion | Alejandro Tapia |
| 10 | 1315 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1316 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1317 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1318 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1319 | 2 | cifra de la medición: % en que bajó la mediana del tiempo para reunir y comparar los datos de una carrera, frente a los sitios oficiales | Alejandro Tapia |
| 10 | 1320 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1321 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1333 | 1 | cifra de la medición: % en que bajó la mediana del tiempo para reunir y comparar los datos de una carrera, frente a los sitios oficiales | Alejandro Tapia |
| 10 | 1341 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia (registro), revisa Cristóbal Rojas |
| 10 | 1344 | 1 | recontar con la cifra final | Alejandro Tapia |
| 10 | 1370 | 1 | anexo con los consentimientos o su constancia, sin datos que permitan relacionarlos con las sesiones; lo trae Rafael Jaque | Rafael Jaque |
| 10 | 1389 | 1 | hojas A, B y C con los datos de las sesiones, sin datos identificables | Alejandro Tapia |
| 11 | 1407 | 2 | n de 40; n de 10; n de 10 | Rafael Jaque |
| 11 | 1408 | 2 | mediana en sitios oficiales, mediana con el sitio, % de reducción | Rafael Jaque |
| 11 | 1409 | 2 | gasto real y ventas; ver 11.4 | Rafael Jaque |
| 11 | 1415 | 1 | x | Rafael Jaque |
| 11 | 1425 | 1 | n final de participantes | Rafael Jaque |
| 11 | 1426 | 1 | resultados de H2, H3 y H4 del capítulo 10 | Rafael Jaque |
| 11 | 1428 | 1 | citas anónimas del tipo «Persona egresada en 2023, Región del Maule» | Rafael Jaque |
| 11 | 1437 | 1 | minutos ahorrados por persona, desde H2 | Rafael Jaque |
| 11 | 1438 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1440 | 1 | costo real | Rafael Jaque |
| 11 | 1465 | 2 | desde H2 | Rafael Jaque |
| 11 | 1468 | 1 | minutos ahorrados por persona según H2, y el valor resultante | Rafael Jaque |
| 11 | 1490 | 2 | confirmar con la facturación que no hubo cargo | Rafael Jaque |
| 11 | 1491 | 3 | $0 o el monto pagado | Rafael Jaque |
| 11 | 1492 | 3 | $0 si no se inscribió; monto si se inscribió | Rafael Jaque |
| 11 | 1493 | 2 | horas registradas por integrante × $13.120 | Rafael Jaque |
| 11 | 1494 | 2 | horas, o «no ejecutado, corresponde a 2027» | Rafael Jaque |
| 11 | 1496 | 3 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1497 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1499 | 1 | gasto real en pesos de 2026, desde la facturación de los proveedores | Rafael Jaque |
| 11 | 1526 | 2 | sitios oficiales | Rafael Jaque |
| 11 | 1571 | 1 | si en H3 hay personas que no identifican qué mide cada cifra ni con el prototipo, se agrega | Rafael Jaque |
| 11 | 1572 | 1 | logrado, parcial o no logrado, por objetivo | Rafael Jaque |
| 11 | 1573 | 2 | lo pagado, si hubo | Rafael Jaque |
| 11 | 1574 | 1 | lo observado en la Tabla 11.1 | Rafael Jaque |
| 11 | 1577 | 1 | lo que la medición mostró que no funcionó | Rafael Jaque |
| 11 | 1638 | 2 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1639 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1640 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1641 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1642 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1643 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1644 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia y Rafael Jaque (gasto) |
| 11 | 1647 | 1 | por lámina, cronometrado y grabado con el celular | Rafael Jaque |
| 12 | 1706 | 1 | requerimientos nuevos o cambiados que surjan de las 5 entrevistas; los trae Alejandro Tapia el 4 de diciembre | Alejandro Tapia |
| 12 | 1707 | 1 | tiempos, errores y observaciones por tarea; los trae Alejandro Tapia | Alejandro Tapia |
| 12 | 1708 | 1 | número de respuestas y subescala de información ocupacional; los traen Alejandro Tapia y Cristóbal Rojas, si los autores dieron el permiso | Cristóbal Rojas y Alejandro Tapia |
| 12 | 1818 | 1 | disponibilidad medida entre el 30 nov. y el 4 dic.; la trae Rafael Jaque | Rafael Jaque |
| 12 | 1824 | 1 | prueba de restauración en 2027; la hace Rafael Jaque | Rafael Jaque |
| 12 | 1828 | 1 | resultado; lo trae Alejandro Tapia | Alejandro Tapia |
| 12 | 1830 | 1 | prueba manual en Firefox y Safari; la hace Alejandro Tapia | Alejandro Tapia |
| 12 | 1852 | 1 | respuesta escrita del SIES; la trae Cristóbal Rojas | Cristóbal Rojas |
| 12 | 1855 | 1 | contrato de cesión firmado; lo gestiona Rafael Jaque en 2027 | Rafael Jaque |
| 12 | 2002 | 1 | captura del tablero con la fecha planificada de cada tarea; la trae Rafael Jaque | Rafael Jaque |
| 12 | 2006 | 1 | confirmar el gasto real a la fecha; lo trae Rafael Jaque | Rafael Jaque |
| 12 | 2182 | 1 | límite de trabajo en curso que se usó y captura del tablero con fechas; los trae Rafael Jaque | Rafael Jaque |
| 12 | 2200 | 1 | captura del tablero y registro de reuniones; los trae Rafael Jaque | Rafael Jaque |
| 12 | 3073 | 1 | procedimiento detallado; lo redacta Rafael Jaque | Rafael Jaque |
| 12 | 3096 | 2 | plazo y qué datos contiene el formulario; lo trae Alejandro Tapia | Alejandro Tapia |
| 13 | 3249 | 1 | Rafael crea las etiquetas Git 0.1.0 a 0.6.0 sobre los commits indicados y actualiza package.json, para que la tabla deje de ser reconstrucción | Rafael Jaque |
| 13 | 3272 | 1 | Rafael o Alejandro crean las etiquetas y la plantilla de incidencia | Rafael Jaque y Alejandro Tapia |
| 13 | 3331 | 1 | captura fechada del tablero; la trae Alejandro Tapia | Alejandro Tapia |
| 13 | 3421 | 2 | incorporar los casos al repositorio y reejecutarlos con otra persona | Rafael Jaque |
| 13 | 3479 | 1 | para 0.7.0, con funciones congeladas el 27 de noviembre y el último commit fusionado hasta el 1 de diciembre, Alejandro ejecuta el conjunto completo (npm test, npm run test:a11y y la integración continua) después de la última fusi | Alejandro Tapia |
| 13 | 3504 | 1 | lista de incidencias abiertas con severidad al terminar la medición, el 4 de diciembre, con su estado | Rafael Jaque |
| 13 | 3518 | 1 | T1 | Rafael Jaque |
| 13 | 3519 | 1 | T2 | Rafael Jaque |
| 13 | 3520 | 1 | T2, H3 | Rafael Jaque |
| 13 | 3521 | 1 | H3 | Rafael Jaque |
| 13 | 3523 | 1 | T3, H2 | Rafael Jaque |
| 13 | 3525 | 1 | T2, si lo incluye | Rafael Jaque |
| 13 | 3527 | 1 | T4, H4 | Rafael Jaque |
| 13 | 3528 | 1 | T4, H4 | Rafael Jaque |
| 13 | 3529 | 1 | T4, H4 | Rafael Jaque |
| 13 | 3530 | 1 | T4 | Rafael Jaque |
| 13 | 3533 | 2 | medición, si alguien lo confunde con contenido, R5 | Rafael Jaque |
| 13 | 3534 | 1 | Rafael, Tabla 13.18 | Rafael Jaque |
| 13 | 3552 | 2 | prueba de red con el navegador sobre las tres páginas | Rafael Jaque |
| 13 | 3554 | 1 | Cristóbal completa las huellas y exige una por carga | Cristóbal Rojas |
| 13 | 3556 | 1 | Alejandro, revisión manual con TalkBack y NVDA | Alejandro Tapia |
| 13 | 3558 | 1 | Rafael, panel de Cloudflare y 10 solicitudes a una ficha real, del 30 de noviembre al 4 de diciembre | Rafael Jaque |
| 13 | 3559 | 1 | plan de pago en 2027 y prueba de restauración | Rafael Jaque |
| 13 | 3560 | 1 | Alejandro, prueba manual en Firefox y Safari | Alejandro Tapia |
| 13 | 3561 | 1 | Rafael y Cristóbal, según la Tabla 12.12 | Rafael Jaque y Cristóbal Rojas |
| 13 | 3569 | 1 | teléfono físico | Rafael Jaque |
| 13 | 3574 | 1 | Rafael | Rafael Jaque |
| 13 | 3575 | 1 | Alejandro, pestaña Red del navegador en las tres páginas con aviso y en la ficha | Alejandro Tapia |
| 13 | 3576 | 1 | Rafael, 30 nov a 4 dic | Rafael Jaque |
| 13 | 3577 | 1 | Rafael mide la barra del 25 y 26 de noviembre; el ciclo que parte el 3 de diciembre debe quedar en 4 GB o menos, el 80 % de 5 GB | Rafael Jaque |
| 13 | 3579 | 1 | Rafael activa la redirección a HTTPS en el panel de Cloudflare, o declara que el dominio definitivo de 2027 la traerá, y repite la prueba | Rafael Jaque |
| 13 | 3581 | 1 | Rafael revisa los registros del Worker | Rafael Jaque |
| 13 | 3584 | 1 | Rafael agrega las demás verificaciones como obligatorias | Rafael Jaque |
| 13 | 3586 | 1 | Alejandro, 4 de diciembre | Alejandro Tapia |
| 13 | 3588 | 1 | Alejandro, Firefox y Safari | Alejandro Tapia |
| 13 | 3604 | 1 | Lighthouse sobre la ficha de una carrera real | Rafael Jaque |
| 13 | 3623 | 1 | Alejandro: 10 personas confirmadas (supuesto R1, exposición 12), y entorno con la versión 0.7.0 | Alejandro Tapia |
| 13 | 3629 | 4 | hoja de registro, Alejandro | Alejandro Tapia |
| 13 | 3630 | 4 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia |
| 13 | 3631 | 4 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia |
| 13 | 3632 | 4 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia |
| 13 | 3642 | 1 | fecha de la sesión de cierre y sede | Rafael Jaque |
| 13 | 3644 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia |
| 13 | 3646 | 1 | remitir a la Tabla 13.22 | Rafael Jaque |
| 13 | 3647 | 1 | Celda sin detalle: se llena con el registro de la medición (30-nov a 4-dic) o con facturas | Alejandro Tapia |
| 13 | 3722 | 1 | Rafael confirma en el panel que no lo cambió | Rafael Jaque |
| 13 | 3724 | 1 | Rafael abre una tabla de registro de despliegues en el repositorio (para el dato del KPI K2) y la llena en cada fusión desde el 27 de noviembre | Rafael Jaque |
| 13 | 3732 | 1 | Rafael ensaya una reversa a la versión inmediatamente anterior antes del 4 de diciembre y anota el tiempo | Rafael Jaque |
| 13 | 3736 | 1 | capturas de pantalla de la portada, la ficha de una carrera, el comparador y /meta con fecha visible (Alejandro); enlace al video de demostración con código QR (Alejandro); y el registro de despliegue de la versión 0.7.0 con fecha | Rafael Jaque y Alejandro Tapia |
| 13 | 3752 | 1 | fecha, quién y tiempo de la restauración de prueba; ver procedimiento abajo | Rafael Jaque |
| 13 | 3768 | 1 | Alejandro lo intenta en un computador limpio y anota dónde se detiene | Alejandro Tapia |
| 13 | 3769 | 1 | Alejandro, con las capturas de 13.16 | Alejandro Tapia |
| 13 | 3771 | 1 | Rafael | Rafael Jaque |
| 13 | 3792 | 1 | medición de CPU en el panel de Cloudflare; la trae Rafael Jaque | Rafael Jaque |
| 13 | 3830 | 1 | se completa el 4 de diciembre con la hoja de registro | Rafael Jaque |

## (d) Decisión del líder o de la asesoría legal

| Cap. | Línea | Marcas | Qué falta | Quién lo tiene |
|---|---|---|---|---|
| 8 | 433 | 1 | fecha de inicio de 2027, la fija Rafael cuando se firme la constitución | Rafael Jaque |
| 10 | 1295 | 1 | se define al constituir la sociedad | Alejandro Tapia |
| 10 | 1301 | 1 | nombre y cargo | Alejandro Tapia |
| 11 | 1501 | 1 | costo real por persona que completó la prueba y por hora de sesión, si se quiere informar; se calcula con el gasto real total y el n de participantes | Rafael Jaque |
| 11 | 1555 | 1 | asignación de cada función; supuesto del equipo: Rafael Jaque | Rafael Jaque |
| 11 | 1587 | 1 | confirmar el acuerdo | Rafael Jaque |
| 11 | 1617 | 1 | política y lugar de respaldos | Rafael Jaque |
| 11 | 1625 | 1 | confirmar el compromiso de aporte de cada socio. | Rafael Jaque |
| 11 | 1645 | 1 | un representante o todos; nadie solo de nexo | Rafael Jaque |
| 12 | 1846 | 1 | publicar la política en el sitio; la publica Rafael Jaque y la valida la asesoría legal | Asesoría legal (la gestiona Rafael Jaque) |
| 12 | 2003 | 1 | crear la etiqueta y definir qué cuenta como defecto; lo hace Rafael Jaque | Rafael Jaque |
| 12 | 3064 | 1 | duración configurada de la sesión y cierre manual visible; lo define Rafael Jaque al construir la cuenta | Rafael Jaque |
| 12 | 3095 | 1 | base de licitud; la define la asesoría legal | Asesoría legal (la gestiona Rafael Jaque) |
| 12 | 3098 | 1 | asesoría legal | Asesoría legal (la gestiona Rafael Jaque) |
| 12 | 3099 | 2 | asesoría legal | Asesoría legal (la gestiona Rafael Jaque) |
| 12 | 3100 | 2 | validar con asesoría legal | Asesoría legal (la gestiona Rafael Jaque) |
| 13 | 3553 | 1 | regla definitiva con fecha de fin de vigencia; Cristóbal y Rafael | Rafael Jaque y Cristóbal Rojas |
| 13 | 3555 | 1 | Rafael crea la etiqueta y define qué cuenta como defecto | Rafael Jaque |
| 13 | 3648 | 1 | acepta / acepta con observaciones / rechaza | Rafael Jaque |
| 13 | 3649 | 1 | firma del docente tutor o de quien designe el instituto; no se firma antes de la medición | Rafael Jaque |
| 13 | 3749 | 1 | Cristóbal define dónde queda una copia compartida de los originales y por cuánto tiempo | Cristóbal Rojas |
| 13 | 3751 | 1 | definir con el jefe de proyecto; propuesta: 24 horas para volver a tener la base con los datos oficiales cargados, porque son reproducibles | Rafael Jaque |
| 13 | 3758 | 1 | alinear con el capítulo 12, plazo de conservación declarado | Rafael Jaque |

## Leyenda

| Cap. | Línea | Marcas | Qué falta | Quién lo tiene |
|---|---|---|---|---|
| — | 9 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 9 | 577 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 10 | 1001 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 10 | 1267 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 11 | 1397 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 12 | 1674 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
| 13 | 3138 | 1 | Leyenda: describe la convención; se retira al cerrar el resto | — |
