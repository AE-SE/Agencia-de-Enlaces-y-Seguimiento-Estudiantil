# Registro de despliegues

Cada fusión a `main` dispara una compilación en Cloudflare (Workers Builds) que, si termina bien, publica una versión nueva del sitio. Esta tabla es el registro de esos despliegues: el dato del KPI K2 (defectos por versión) y la evidencia del paso 6 del procedimiento de despliegue (Entregable II, 13.16).

**De dónde sale.** Reconstruido el 9 de diciembre de 2026 desde el historial de `main` y la verificación «Workers Builds: agencia-de-enlace» que Cloudflare deja en cada commit de GitHub (API de *check runs*). Hora de Chile. Las etiquetas de versión están en el repositorio (`git tag`); la numeración se explica en el Entregable II, 13.4.

**Resumen al 9-dic (desde el 27-nov):** 79 fusiones; 66 publicadas, 3 con compilación fallida y 10 sin compilación propia. Una compilación fallida no cambia el sitio: Cloudflare mantiene la versión anterior. Las tres fallas son del 30-nov entre las 20:13 y las 21:14 (registro de compilación en el panel de Cloudflare, leído el 9-dic): en `96f11a2` y `4a6a66a`, la API de Cloudflare rechazó la subida de la versión con un error desconocido (código 10002), después de compilar bien; en `35b2812`, el token de compilación pertenecía a una cuenta que ya no estaba en la organización. Ninguna fue un defecto del código, y las compilaciones siguientes funcionaron con el token actual. Las fusiones «sin compilación propia» llegaron seguidas de otra y quedaron incluidas en la compilación siguiente.

**Del 9-dic (20:43) al 12-dic:** 16 fusiones más (#431 a #439 y #441 a #447), todas publicadas, según la misma verificación leída el 12-dic. Dos traen código: la #436 (`/transparencia`) y la #445 (detector de crisis, `lib/ia/crisis.ts`). Ninguna de las dos tiene etiqueta de versión propia.

**Del 12-dic (20:20 a 23:12):** 11 fusiones más (#448 a #458), 10 publicadas y una sin compilación propia (#453), según la misma verificación leída el 12-dic. Ninguna cambia el código del sitio: la #451 y la #452 tocan el lector del DEMRE (`datos/`, Python) y la #454 actualiza los datos del tablero (`lib/datos/transparencia.json`). Las cargas en la base de producción de esa noche no pasan por esta tabla: están en `docs/datos/carga-lotes.md` y `supabase/README.md`.

**Del 12-dic (23:15) al 13-dic:** 2 fusiones más (#459 y #460), las dos publicadas, según la misma verificación leída el 13-dic. La #460 sí cambia el código del sitio (`lib/datos/acreditacion.ts` y la ficha): la acreditación vencida pasa a «En renovación» o «Por confirmar». Su migración se aplicó en producción antes de fusionar (`supabase/README.md`). El 13-dic, la ficha publicada de Medicina de la USS (sede Santiago) dice «En renovación».

**13-dic (14:13 a 15:20):** 3 fusiones más (#461 a #463), las tres publicadas, según la misma verificación leída el 13-dic. Las tres cambian lo que ve la persona: la #461 explica la UF y la UTM en `/beneficios` (texto en `datos/beneficios/beneficios_2027.json`), la #462 agrega avisos sin JavaScript en `/meta`, el simulador y `/hoja`, y la #463 agrega en `/meta` las alternativas del sistema centralizado cuando la meta no tiene corte. Se comprobaron en el sitio publicado el mismo día: los textos de `/beneficios`, los avisos con JavaScript apagado y la lista nueva con una respuesta de alternativas simulada.

**Verificación posterior.** Antes del 9-dic no se anotó por despliegue. Desde el 9-dic, el flujo `.github/workflows/vigilar-sitio.yml` comprueba cada 6 horas que el sitio publicado cargue carreras. **Desde ahora:** al fusionar, agregar la fila arriba de la tabla con el resultado de la compilación y de la verificación.

| Fecha y hora | PR | Commit o versión de Cloudflare | Tipo | Autor | Resultado | Versión |
|---|---|---|---|---|---|---|
| 2026-12-13 15:20 | #463 | `41d4f2e` | fix | rafajaque | Publicada; `/meta` muestra la lista sin comparar (respuesta simulada, 13-dic) |  |
| 2026-12-13 15:15 | #462 | `3d91f52` | fix | rafajaque | Publicada; `/meta` y `/simulador` muestran el aviso sin JavaScript (13-dic) |  |
| 2026-12-13 14:13 | #461 | `a7eaf44` | fix | rafajaque | Publicada; `/beneficios` muestra la UF y la UTM explicadas (13-dic) |  |
| 2026-12-13 14:05 | #460 | `a39d4de` | datos | rafajaque | Publicada; la ficha de la USS dice «En renovación» (13-dic) |  |
| 2026-12-12 23:15 | #459 | `70e308c` | docs | rafajaque | Publicada |  |
| 2026-12-12 23:12 | #458 | `0b95566` | docs | rafajaque | Publicada |  |
| 2026-12-12 23:04 | #457 | `ea08fe9` | docs | rafajaque | Publicada |  |
| 2026-12-12 23:03 | #456 | `4bce075` | docs | rafajaque | Publicada |  |
| 2026-12-12 23:00 | #455 | `9c4ad10` | docs | rafajaque | Publicada |  |
| 2026-12-12 22:51 | #454 | `95cdc1f` | datos | rafajaque | Publicada; `/transparencia` mostró las cifras nuevas (bitácora del 12-dic) |  |
| 2026-12-12 22:42 | #453 | `8b44c6e` | docs | rafajaque | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-12 22:40 | #452 | `eb3f48a` | fix | rafajaque | Publicada |  |
| 2026-12-12 22:24 | #451 | `021cac5` | datos | rafajaque | Publicada |  |
| 2026-12-12 20:50 | #450 | `e52070c` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:22 | #449 | `6de5242` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:20 | #448 | `c6e6b16` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:18 | #445 | `71e86ce` | fix | rafajaque | Publicada |  |
| 2026-12-12 20:12 | #444 | `c2b0b32` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:10 | #446 | `52f6668` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:03 | #447 | `d736f65` | docs | rafajaque | Publicada |  |
| 2026-12-12 20:03 | #441 | `9609415` | docs | Alejandro Tapia | Publicada |  |
| 2026-12-12 17:03 | #443 | `479df52` | docs | rafajaque | Publicada |  |
| 2026-12-12 16:58 | #442 | `8db3b14` | docs | rafajaque | Publicada |  |
| 2026-12-12 16:50 | #439 | `cf10bb5` | docs | Cristobal Rojas Perez | Publicada |  |
| 2026-12-09 21:41 | #438 | `633df7e` | docs | rafajaque | Publicada |  |
| 2026-12-09 21:37 | #437 | `cc030c6` | docs | rafajaque | Publicada |  |
| 2026-12-09 21:35 | #436 | `3e21ab8` | feat | rafajaque | Publicada; `/transparencia` respondió 200 en producción (bitácora del 9-dic) |  |
| 2026-12-09 21:16 | #435 | `92e6742` | docs | rafajaque | Publicada |  |
| 2026-12-09 20:57 | #434 | `594b07d` | docs | rafajaque | Publicada |  |
| 2026-12-09 20:53 | #433 | `84c2079` | docs | rafajaque | Publicada |  |
| 2026-12-09 20:50 | #432 | `d18e51a` | docs | rafajaque | Publicada |  |
| 2026-12-09 20:43 | #431 | `ebe6598` | docs | rafajaque | Publicada |  |
| 2026-12-09 20:40 | — | `8ec15d89` | ensayo | Claude (pedido del líder) | Vuelta a la versión actual con «Promote version» en 6,4 s; portada, búsqueda y `/privacidad` en 200 | |
| 2026-12-09 20:40 | — | `f3764548` | ensayo | Claude (pedido del líder) | **Ensayo de reversa** (13.16) a la versión del #429 en 7,6 s; portada, búsqueda y `/privacidad` en 200 | |
| 2026-12-09 20:35 | #430 | `02d66f5` | docs | rafajaque | Publicada | |
| 2026-12-09 20:27 | #429 | `57857c1` | feat | rafajaque | Publicada | 0.8.0 |
| 2026-12-09 20:16 | #428 | `e276e2b` | docs | rafajaque | Publicada |  |
| 2026-12-09 19:27 | #427 | `2932257` | docs | rafajaque | Publicada |  |
| 2026-12-09 19:26 | #419 | `245e2c8` | fix | Alejandro Tapia | Publicada |  |
| 2026-12-09 19:21 | #426 | `2a333ef` | docs | rafajaque | Publicada |  |
| 2026-12-09 19:18 | #425 | `e4a2bb7` | feat | rafajaque | Publicada |  |
| 2026-12-09 18:37 | #424 | `99ccc74` | docs | rafajaque | Publicada |  |
| 2026-12-09 18:29 | #423 | `ec56437` | docs | rafajaque | Publicada |  |
| 2026-12-09 18:24 | #420 | `d98ccd5` | docs | rafajaque | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-08 17:13 | #418 | `f59c0e0` | fix | rafajaque | Publicada |  |
| 2026-12-08 17:10 | #417 | `32b3fda` | docs | rafajaque | Publicada |  |
| 2026-12-08 13:53 | #386 | `91932b4` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-07 21:52 | #415 | `c2432c0` | docs | rafajaque | Publicada |  |
| 2026-12-07 21:51 | #395 | `bc010ad` | docs | Alejandro Tapia | Publicada |  |
| 2026-12-07 21:50 | #394 | `feb2713` | docs | Alejandro Tapia | Publicada |  |
| 2026-12-06 21:11 | #414 | `a6d7398` | docs | rafajaque | Publicada |  |
| 2026-12-06 21:09 | #379 | `f768215` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-06 21:06 | #413 | `54ef92a` | docs | Cristobal Rojas Perez | Publicada |  |
| 2026-12-06 21:06 | #412 | `670e57a` | docs | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-06 21:06 | #411 | `0a59c7a` | docs | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-06 21:06 | #410 | `3181ba0` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-06 21:06 | #388 | `7d6ce05` | test | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-06 21:06 | #381 | `10b5917` | docs | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-05 04:57 | #408 | `2d0944c` | docs | rafajaque | Publicada |  |
| 2026-12-05 04:50 | #406 | `df33dd0` | feat | Cristobal Rojas Perez | Publicada |  |
| 2026-12-05 04:47 | #404 | `3bf10ab` | feat | Cristobal Rojas Perez | Publicada |  |
| 2026-12-05 04:43 | #403 | `da90cac` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-05 04:40 | #407 | `081f47b` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-04 21:11 | #402 | `0e65256` | docs | rafajaque | Publicada |  |
| 2026-12-04 21:08 | #396 | `c563f9c` | feat | Cristobal Rojas Perez | Publicada |  |
| 2026-12-04 21:07 | #400 | `25e3c41` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-04 21:06 | #399 | `17599d0` | feat | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-12-04 21:05 | #398 | `7f3d59c` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-04 21:05 | #397 | `38e82bf` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-12-04 20:47 | #401 | `0a10910` | docs | rafajaque | Publicada |  |
| 2026-12-02 22:07 | #393 | `7a67459` | fix | rafajaque | Publicada |  |
| 2026-12-02 21:11 | #392 | `328cd00` | feat | rafajaque | Publicada |  |
| 2026-12-02 20:21 | #391 | `a3c16f3` | feat | rafajaque | Publicada |  |
| 2026-12-02 19:43 | #390 | `68aabb8` | docs | rafajaque | Publicada |  |
| 2026-11-30 22:45 | #378 | `446c771` | docs | rafajaque | Publicada | 0.7.0 |
| 2026-11-30 22:41 | #377 | `df5f8ed` | docs | rafajaque | Publicada |  |
| 2026-11-30 22:15 | #376 | `ec9c4e9` | docs | rafajaque | Publicada |  |
| 2026-11-30 21:57 | #375 | `25f188e` | docs | rafajaque | Publicada |  |
| 2026-11-30 21:26 | #374 | `85199a2` | fix | rafajaque | Publicada |  |
| 2026-11-30 21:14 | #370 | `35b2812` | test | Cristobal Rojas Perez | **Compilación fallida**: siguió activa la versión anterior |  |
| 2026-11-30 21:00 | #373 | `684683a` | perf | rafajaque | Publicada |  |
| 2026-11-30 20:15 | #372 | `4a6a66a` | docs | rafajaque | **Compilación fallida**: siguió activa la versión anterior |  |
| 2026-11-30 20:13 | #371 | `96f11a2` | fix | rafajaque | **Compilación fallida**: siguió activa la versión anterior |  |
| 2026-11-30 20:08 | #369 | `eef60bb` | feat | Alejandro Tapia | Publicada |  |
| 2026-11-30 19:38 | #364 | `2b09579` | docs | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 19:38 | #340 | `600cc76` | fix | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 19:34 | #367 | `56d608d` | perf | rafajaque | Publicada |  |
| 2026-11-30 19:33 | #368 | `d97fedd` | docs | rafajaque | Publicada |  |
| 2026-11-30 19:31 | #342 | `22eef75` | docs | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 19:31 | #365 | `3e0db9e` | fix | rafajaque | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-11-30 19:31 | #337 | `c4584ce` | datos | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-11-30 19:30 | #336 | `2f83dc1` | test | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 19:25 | #366 | `c1405b9` | docs | rafajaque | Publicada |  |
| 2026-11-30 19:22 | #341 | `1d1a4f1` | docs | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 19:22 | #339 | `3165a71` | datos | Cristobal Rojas Perez | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-11-30 19:22 | #338 | `cce2087` | datos | Cristobal Rojas Perez | Publicada |  |
| 2026-11-30 18:16 | #363 | `5760348` | docs | rafajaque | Publicada |  |
| 2026-11-30 18:11 | #362 | `0f7d9f0` | docs | rafajaque | Publicada |  |
| 2026-11-30 15:00 | #360 | `d0174cf` | docs | rafajaque | Publicada |  |
| 2026-11-30 14:59 | #361 | `04b13e8` | fix | rafajaque | Sin compilación propia (la incluyó la fusión siguiente) |  |
| 2026-11-29 15:53 | #348 | `edff9ad` | fix | Alejandro Tapia | Publicada |  |
| 2026-11-29 15:50 | #358 | `e1e1140` | docs | Alejandro Tapia | Publicada |  |
| 2026-11-29 15:39 | #359 | `c5edcce` | docs | rafajaque | Publicada |  |
| 2026-11-27 21:08 | #357 | `83b57fd` | feat | rafajaque | Publicada |  |
| 2026-11-27 19:40 | #354 | `3fab06f` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:38 | #327 | `f40a9d2` | feat | Alejandro Tapia | Publicada |  |
| 2026-11-27 19:38 | #356 | `b463c15` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:36 | #355 | `6051751` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:35 | #353 | `6770348` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:33 | #352 | `a521d90` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:31 | #351 | `f62098b` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:29 | #350 | `916062a` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:27 | #349 | `c517097` | docs | rafajaque | Publicada |  |
| 2026-11-27 19:23 | #347 | `944673d` | docs | rafajaque | Publicada |  |
