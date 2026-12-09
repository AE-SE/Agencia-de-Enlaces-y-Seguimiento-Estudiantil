import type { Metadata } from "next";

import { CabeceraInterior } from "@/app/_componentes/CabeceraInterior";
import { Enlace } from "@/app/_componentes/Enlace";
import { fechaLarga } from "@/lib/datos/fechas";

// Reusa el estilo de Quiénes somos: la misma página de texto, sin componentes propios.
import estilos from "../quienes-somos/quienes-somos.module.css";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Qué datos trata la Agencia de Enlace y Seguimiento Estudiantil, para qué y qué puedes hacer con ellos.",
};

// Versión 1 de la política (art. 14 ter, Ley 19.628 según la Ley 21.719). Describe solo lo que el sitio
// hace hoy, sin cuenta; docs/privacidad.md es el diseño interno y no se publica tal cual.
// Pendiente de revisión legal: la valida la asesoría legal antes de abrir cuentas.
const VERSION = "1";
const FECHA_VERSION = "2026-12-09";
const URL_LEY = "https://www.bcn.cl/leychile/navegar?idNorma=1209272";

export default function Privacidad() {
  return (
    <div data-pagina-interior>
      <CabeceraInterior pagina="privacidad" titulo="Privacidad">
        <p>
          Qué datos trata este sitio, para qué y qué puedes hacer con ellos. Versión {VERSION}, del <time dateTime={FECHA_VERSION}>{fechaLarga(FECHA_VERSION)}</time>.
        </p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina" className={estilos.pagina}>
        <section className={estilos.seccion} aria-labelledby="corto">
          <h2 id="corto">En corto</h2>
          <ul>
            <li>Usas todo el sitio sin cuenta. No te pedimos tu nombre, tu RUT, tu edad, tu correo ni tu teléfono.</li>
            <li>Tu meta y tus preferencias se guardan solo en tu teléfono o computador. Nosotros no las vemos.</li>
            <li>No usamos cookies ni código de otras empresas para seguirte. No vendemos datos.</li>
          </ul>
        </section>

        <section className={estilos.seccion} aria-labelledby="responsable">
          <h2 id="responsable">Quién es responsable</h2>
          <p>
            El equipo que hace la Agencia: Rafael, Alejandro y Cristóbal, estudiantes de Ingeniería de Ejecución en Informática de AIEP, sede San Fernando. Hoy la Agencia es nuestro proyecto de título y todavía no es una empresa.
          </p>
          {/* TODO(contacto): publicar aquí el canal de contacto para consultas y derechos cuando el equipo lo defina. */}
          <p>Todavía no tenemos un canal de contacto. Lo publicaremos en esta página antes de abrir cuentas.</p>
        </section>

        <section className={estilos.seccion} aria-labelledby="que-datos">
          <h2 id="que-datos">Qué datos se tratan y para qué</h2>
          <ul>
            <li>
              <strong>Tu meta y tus preferencias</strong> (hasta tres carreras). Se guardan en tu navegador para que las encuentres al volver. No salen de tu dispositivo.
            </li>
            <li>
              <strong>Tus puntajes en el simulador.</strong> El cálculo se hace en tu dispositivo. No se envían ni se guardan.
            </li>
            <li>
              <strong>Alternativas cercanas.</strong> Para mostrarlas, el sitio pide al servidor las carreras del área y la región de tu meta, como en cualquier búsqueda. La carrera de tu meta, su puntaje y tus preferencias no se envían.
            </li>
            <li>
              <strong>Las páginas que abres.</strong> Cuando abres una ficha, comparas carreras o armas tu hoja de decisión, la dirección de la página lleva los códigos de esas carreras, como en cualquier sitio. Lo que escribes en la hoja no viaja en la dirección: queda en tu navegador.
            </li>
            <li>
              {/* Comprobado en el panel de Cloudflare el 9-dic-2026: el Worker no tiene Workers Logs ni Logpush activos.
                  Si se activan, esta página debe decir qué se guarda y por cuántos días. */}
              <strong>Tu dirección IP.</strong> Como en cualquier sitio web, tu navegador la envía al pedir una página. La recibe Cloudflare, la empresa que entrega el sitio, solo para hacerlo llegar a tu pantalla. No la guardamos en registros nuestros.
            </li>
          </ul>
        </section>

        <section className={estilos.seccion} aria-labelledby="proveedores">
          <h2 id="proveedores">Con quién trabajamos</h2>
          <ul>
            <li><strong>Cloudflare</strong> entrega el sitio desde su red mundial.</li>
            <li><strong>Supabase</strong> guarda los datos oficiales de las carreras, en São Paulo, Brasil. No guarda datos tuyos.</li>
          </ul>
          <p>Los avisos de «Publicidad» los entrega este mismo sitio y no usan tus datos.</p>
          <p>Tratamos estos datos porque son necesarios para mostrarte el sitio que pides: la ley lo llama interés legítimo. No te pedimos consentimiento porque no guardamos nada tuyo que lo requiera.</p>
        </section>

        <section className={estilos.seccion} aria-labelledby="derechos">
          <h2 id="derechos">Qué puedes hacer</h2>
          <ul>
            <li>Borrar tu meta y tus preferencias cuando quieras, con el botón <Enlace href="/meta">Borrar mis datos de este dispositivo</Enlace>. También se borran si limpias los datos de tu navegador.</li>
            <li>Como no guardamos datos tuyos, no tenemos nada que entregarte, corregir ni borrar de nuestro lado.</li>
          </ul>
        </section>

        <section className={estilos.seccion} aria-labelledby="cambios">
          <h2 id="cambios">Si esto cambia</h2>
          <p>
            Hoy no hay cuentas. Si algún día las abrimos, serán opcionales y antes publicaremos aquí una nueva versión de esta página: qué guarda la cuenta, para qué, por cuánto tiempo y cómo borrarla.
          </p>
          <p>
            Diseñamos el sitio para cumplir la <Enlace href={URL_LEY}>Ley 21.719 de protección de datos personales</Enlace>. Esta versión todavía no la revisa una abogada o un abogado.
          </p>
        </section>
      </main>
    </div>
  );
}
