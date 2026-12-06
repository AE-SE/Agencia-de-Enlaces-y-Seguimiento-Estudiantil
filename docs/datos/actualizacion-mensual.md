# Actualización mensual y control de vigencia de datos

Procedimiento propuesto el 6 de diciembre de 2026. Responsable: Datos; revisión y autorización de publicación: jefatura, según [AGENTS.md](../../AGENTS.md). Complementa la [carga por lotes](carga-lotes.md); no acredita que ya se ejecutó un control mensual.

## Cuándo y con qué evidencia

Ejecutar cada mes y ante una nueva publicación oficial, un cambio de estructura o una discrepancia detectada. Registrar la fecha real de comprobación, el responsable, el período publicado, la URL y la evidencia. No adelantar una fecha de consulta ni convertir una descarga parcial en una lectura completa de K4.

Antes de empezar, revisar [fuentes y términos](../fuentes.md), el [registro de descargas](../../datos/registro_descargas.md), el [diccionario](diccionario.md) y el informe de la carga anterior. Los archivos crudos y los informes temporales permanecen fuera de Git si contienen datos individuales o información reservada.

## 1. Fijar el inventario publicado

Enumerar los conjuntos que usa el sitio: oferta y costos, indicadores SIES, ponderaciones y vacantes, cortes, acreditación, beneficios y calendarios, y cualquier otro conjunto efectivamente publicado. Una familia puede tener varios conjuntos y períodos: el inventario debe conservar esa separación.

Usar el mismo inventario en todo el control. Si no se puede determinar qué versión fue cargada, registrar «no comprobado». No inferir la carga publicada a partir del archivo que exista hoy en el computador.

## 2. Consultar la publicación oficial

Para cada conjunto, abrir la fuente y comprobar si existe una versión posterior aplicable al período que muestra el portal. Registrar URL exacta, período, fecha de consulta y resultado. Si sus términos siguen por verificar, hacer consulta manual y no automatizar la descarga.

Un HTTP 200 no prueba que se descargó un archivo: comprobar que el contenido sea realmente XLSX, CSV o PDF y no una página HTML de mantenimiento. Si no está disponible, conservar la evidencia anterior y registrar el intento fallido; no cambiar su fecha de verificación.

Cuando se descarga un archivo autorizado, guardarlo en `datos/crudos/` y calcular su huella:

```sh
sha256sum datos/crudos/nombre-del-archivo
```

La huella identifica los bytes de esa copia, no demuestra por sí sola que sea la publicación vigente ni que se haya utilizado en producción.

## 3. Decidir el tratamiento

| Situación | Acción |
|---|---|
| Misma versión y carga identificada | Registrar el contraste y su evidencia. |
| Nueva versión aplicable | Preparar la actualización en una rama `datos/…`, conservando el original y el registro anterior. |
| Cambio de columnas o significado | Detener la generación; ajustar y probar el cargador antes de escribir en la base. |
| Fuente caída o carga original sin identificar | Registrar «no comprobado» y la limitación; no certificar vigencia. |
| Discrepancia entre fuentes o recuentos | Investigar versiones y definiciones; mantener la incidencia abierta hasta justificar el tratamiento. |
| Dato ausente o suprimido | Conservar `null` y el motivo oficial; nunca sustituirlo por cero. |

Los cortes de C12 requieren contrastar el Archivo de Postulación con las estadísticas correspondientes a la misma versión. Un mínimo reproducido con recuentos discrepantes no queda validado por coincidir numéricamente. No sobrescribir los cortes publicados con una descarga posterior sin resolver esa diferencia.

## 4. Preparar, probar y publicar

Seguir [la guía de lotes](carga-lotes.md) para generar, revisar y probar los cambios. Aplicar las pruebas del cargador afectado y contrastar al menos tres valores contra su fuente, con URL y fecha. Comparar conteos, nulos, unidades, períodos y claves antes y después; una baja inesperada exige explicación.

Antes de producción, probar en una base aparte. No asumir que el comando de carga admite una base vacía: la guía documenta el orden y las condiciones. La publicación sigue el flujo de PR y revisión del proyecto; este procedimiento no autoriza una carga directa.

Tras la publicación, comprobar en el sitio cifras y ausencias, fuente, enlace, período, fecha y rótulo de elaboración propia. Otra persona revisa la muestra; registrar quién, cuándo y qué comprobó. Que CI apruebe no sustituye ese contraste.

## 5. Registrar y calcular K4

Guardar un registro agregado por conjunto con estas columnas: identificador, período publicado, versión cargada, fuente, URL, fecha de consulta, huella si aplica, versión oficial vigente, resultado, evidencia, acción, responsable y segunda revisión. No incluir claves, identificadores personales ni archivos individuales.

La fórmula existente en el Entregable II, tabla 8.18, es:

**K4 = conjuntos publicados cuya vigencia se comprobó ÷ conjuntos publicados × 100.**

Los conjuntos no comprobados permanecen en el denominador. Informar aparte cuántos son y por qué no pudieron verificarse. Si falta el inventario completo, no hay lectura global de K4; reportar únicamente el alcance parcial. Si no hay conjuntos publicados, indicar «no aplica», sin dividir por cero.

## Cierre de cada control

- Inventario y fecha de corte identificados.
- Cada resultado enlaza su evidencia y distingue descarga, carga y comprobación publicada.
- Actualizaciones registradas sin borrar la trazabilidad histórica.
- Diferencias y fuentes caídas quedan pendientes con su causa conocida y próximo paso.
- Lectura de K4 limitada al inventario realmente comprobado.

Pendiente de ejecución: este documento describe el método; no contiene una lectura mensual, una restauración probada ni una revisión independiente ya realizada.
