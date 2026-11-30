import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Caché de assets (solo lectura): las páginas prerenderizadas en el build (preguntas, quiénes somos, mapa,
// meta…) se sirven desde los assets del Worker, sin armar la página con React en cada visita. Sin ella
// respondían con x-nextjs-cache: MISS y gastaban ~350 ms de CPU, contra 10 ms del plan gratuito: error
// 1102 de Cloudflare (ADR 0003, nota del 30-nov). No sirve para páginas con `revalidate` ni ayuda a las
// dinámicas (`force-dynamic`), que siguen igual. Su contenido cambia solo al desplegar, y solo si el
// despliegue corre `opennextjs-cloudflare deploy` (npm run cf:deploy), que sube la caché a los assets.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
