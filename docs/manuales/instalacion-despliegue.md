# Manual de instalación y despliegue

Propuesta del 6 de diciembre de 2026, basada en los archivos del repositorio. Para quien prepara un entorno local o administra el sitio. Una persona distinta de quien lo escribió probó la instalación local con ayuda el 14 de diciembre de 2026; el resultado y su alcance se registran al final.

## 1. Requisitos y copia del proyecto

Leer [AGENTS.md](../../AGENTS.md). Instalar Node.js 24 con npm; `package.json` exige `>=24 <25`. Para las comprobaciones de datos se necesita Python 3. Las pruebas de privacidad requieren PostgreSQL 16 según [la guía de Supabase](../../supabase/README.md).

Trabajar en el fork y una rama desde `main` actualizado, como indica [la guía del equipo](../equipo/README.md). Desde la raíz del proyecto comprobar:

```sh
node --version
npm --version
npm ci
```

`npm ci` utiliza `package-lock.json`; no sustituirlo por una actualización de dependencias para instalar el proyecto.

## 2. Elegir el origen de los datos

Copiar la plantilla local, sin sobrescribir una configuración existente:

```sh
cp -n .env.example .env.local
```

En Windows (PowerShell):

```powershell
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

### Prueba local sin credenciales

En `.env.local`, establecer `OFERTA_LOCAL=1`. La muestra viene en `datos/ejemplos/carreras.json`; no contiene el catálogo completo. Prepararla y arrancar:

```sh
npm run datos:ejemplo-si-falta
npm run dev
```

Abrir `http://localhost:3000`. Si se cambia de origen de datos, reiniciar el servidor. No usar la cantidad de carreras de la muestra para inferir el tamaño del catálogo publicado.

### Lectura del catálogo de Supabase

Obtener del líder por canal privado `SUPABASE_URL` y `SUPABASE_ANON_KEY` y configurarlas en `.env.local`. Desactivar `OFERTA_LOCAL` o dejarla sin definir. El servidor consulta Supabase; estas variables no llevan el prefijo `NEXT_PUBLIC_`.

La clave de servicio y `SUPABASE_DB_URL` no son necesarias para buscar, comparar ni simular con el catálogo público. Se usan solo en los procesos de servidor o carga indicados en `.env.example`. Gemini corresponde al asistente y su configuración no es requisito de los recorridos públicos de carreras.

No subir `.env.local`, pegar secretos en comentarios ni imprimirlos en los registros. No ejecutar una exportación completa de Supabase para arrancar el sitio: la aplicación consulta páginas de resultados y su catálogo en vivo.

## 3. Preparar una base nueva

Esta parte requiere acceso del administrador a un proyecto separado de prueba. Configurar región São Paulo y las opciones de API y RLS descritas en [Supabase](../../supabase/README.md).

Aplicar las migraciones fusionadas de `supabase/migrations/`, respetando su orden y el registro de las ya aplicadas. No repetirlas a ciegas ni editar una migración aplicada. La instrucción histórica que muestra solo la migración base no representa una instalación completa actual.

Preparar los archivos oficiales con sus fuentes y períodos según [el registro de descargas](../../datos/registro_descargas.md). Una copia nueva no trae `datos/procesados/`: producir primero `oferta.csv` y `carga.csv` como indica la [sección 1 de la guía de carga](../datos/carga-lotes.md#1-archivo-de-entrada). Seguir [la guía de carga por lotes](../datos/carga-lotes.md) para generar, probar, revisar y cargar los lotes en orden. Los conteos de esa guía corresponden a su versión de entrada, no a un valor fijo que deba forzarse sobre una publicación posterior.

El cargador de lotes no admite sin más una base sin variantes: seguir el procedimiento de primera carga de la guía. Conservar originales e informes y comprobar conteos, nulos, permisos y una ficha antes de usar la base.

## 4. Comprobar la instalación

```sh
npm run lint
npm test
python3 scripts/tokens.py --check
npm run build
npm run start
```

Con el modo local configurado, comprobar portada, búsqueda, ficha, comparador, simulador, meta y beneficios. Verificar fuente, período y fecha, y que las ausencias no aparezcan como cero. Para producción local, `start` necesita una compilación previa. La guía de componentes `/componentes` solo existe en desarrollo.

Para accesibilidad, instalar Chromium de Playwright y ejecutar con la muestra local:

```sh
npx playwright install chromium
OFERTA_LOCAL=1 npm run test:a11y
```

En Windows (PowerShell):

```powershell
$env:OFERTA_LOCAL = '1'; npm run test:a11y
```

Las pruebas en Chromium no prueban por sí solas Firefox, Safari ni la instalación en Android. Registrar aparte esos controles si se realizan. Las pruebas de privacidad se ejecutan siguiendo [Supabase](../../supabase/README.md), sobre una base local de prueba.

## 5. Preparar Cloudflare

El proyecto utiliza Workers con OpenNext. [wrangler.jsonc](../../wrangler.jsonc) declara `.open-next/worker.js`, los assets y `nodejs_compat`. Mantener la configuración versionada; no cambiar el nombre del Worker productivo ni su fecha de compatibilidad para una prueba.

Con permisos del administrador en un entorno de prueba, configurar las variables de lectura de Supabase para el servidor. No habilitar `OFERTA_LOCAL=1` en el sitio público. Las variables locales no equivalen a variables de un Worker: comprobar su configuración en el entorno que se va a usar.

```sh
npm run cf:build
npm run cf:preview
```

La vista previa vuelve a compilar según `package.json`. Comprobar las rutas y los datos en el entorno del adaptador; `next start` no sustituye esa prueba. No se ha ejecutado esta etapa con credenciales en la preparación de este manual.

Después de la revisión del proyecto y con la autorización de publicación correspondiente, el administrador usa:

```sh
npm run cf:deploy
```

Este comando publica en el Worker configurado. Antes de ejecutarlo confirmar cuenta, destino y commit aprobado. Preparar un manual no autoriza un despliegue sobre producción.

## 6. Comprobar y registrar la publicación

Abrir la URL publicada y comprobar la búsqueda con catálogo real, una ficha, una comparación y las fuentes. Verificar a 360 px, con teclado y en ambos temas. Comprobar errores y formularios sin JavaScript según las pruebas existentes.

Registrar commit, entorno, fecha, responsable, ejecución de compilación/despliegue y resultado de cada recorrido. Si falla, conservar el registro y seguir el procedimiento del administrador para volver al despliegue anterior; no restaurar ni borrar datos como respuesta automática a un fallo de interfaz.

## Problemas frecuentes

| Síntoma | Comprobación |
|---|---|
| PowerShell bloquea `npm.ps1` (política de ejecución de scripts, activa por defecto en Windows) | Usar `npm.cmd` en lugar de `npm` y `npx.cmd` en lugar de `npx` en esa terminal. |
| `npm` no existe | La instalación de Node debe incluir npm y estar en el PATH de esa terminal. |
| Pocas carreras | Revisar si está activo `OFERTA_LOCAL`; la muestra es deliberadamente pequeña. |
| Faltan variables de Supabase | Configurar ambas variables de lectura y reiniciar el servidor, o usar explícitamente el modo local. |
| Error de columna o vista inexistente | Comparar migraciones aplicadas y versión del código; no inventar valores para ocultar el error. |
| La ficha no tiene un indicador | Comprobar fuente, período y motivo; no asumir que un nulo es un error de instalación. |
| `No such file or directory: 'datos/procesados/oferta.csv'` | Falta el primer paso de la carga: ejecutar `datos/cargar_oferta.py` antes que los demás, según la [guía de carga](../datos/carga-lotes.md#1-archivo-de-entrada). |
| `start` no encuentra una compilación | Ejecutar `npm run build` en la misma copia del proyecto. |
| Fuente devuelve HTML en lugar del archivo | Registrar el fallo de la fuente; no tratar HTTP 200 como validación de contenido. |
| El sitio dice «No pudimos cargar las carreras» | En el panel de Supabase, ver si el proyecto está pausado y usar «Resume project» (no tiene costo en el plan gratuito; la restauración tarda minutos). El flujo `vigilar-sitio.yml` revisa esto cada 6 horas y falla si el sitio no carga carreras. |

## Registro de la prueba independiente

El 14 de diciembre de 2026 a las 00:21, Alejandro probó la instalación local en Windows 10 con Git 2.56.1, Node 24.22.3, npm 11.19.1 y Python 3.13.17, sobre el commit `5bdccdd` y con la oferta de ejemplo. Pudo abrir y recorrer el sitio; informó que lint, `npm test`, la comprobación de tokens y la compilación pasaron. Según indicó Alejandro, la ayuda se limitó a usar `npm.cmd` porque PowerShell bloqueaba `npm` en ese computador. Ese bloqueo lo produce la política de ejecución de scripts de PowerShell, no la antigüedad del equipo.

**Hallazgo:** la prueba automática de accesibilidad de «Mi meta» (`tests/accesibilidad/meta.spec.ts`) falló al recargar: esperaba una carrera en la lista y recibió una lista vacía. La prueba lee la lista justo después de recargar, sin esperar a que el navegador la arme, así que en un equipo lento puede fallar aunque el sitio funcione; en la integración continua pasa. El resultado no permite declarar aprobada esa ejecución de accesibilidad. No se comprobaron en esta prueba la base de Supabase ni el despliegue en Cloudflare. La ejecución sin ayuda que solicita la tabla 13.27 aún no está acreditada.

**Segunda prueba, 17 de diciembre de 2026, 16:10.** Alejandro siguió el manual en Windows 10 con Git 2.56.1, Node 24.22.3 y npm 11.19.1, sobre el commit del PR 495. Informó que probó la oferta de ejemplo y la lectura del catálogo de Supabase, y que aplicó las migraciones en un proyecto de prueba. Se detuvo en la sección 3: la guía pedía `datos/procesados/carga.csv` sin explicar cómo producirlo en una copia nueva, y el intento falló porque faltaba `oferta.csv`. El 21 de diciembre se agregó ese paso a la guía de carga. La prueba no llegó a la carga de datos ni al despliegue en Cloudflare, así que el manual completo sin ayuda sigue sin acreditarse.
