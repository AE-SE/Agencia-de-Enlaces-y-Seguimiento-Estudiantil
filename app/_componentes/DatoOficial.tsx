import type { Indicador } from '@/lib/datos/carreras';
import { fechaLarga, periodoLegible } from '@/lib/datos/fechas';
import { nombreDeFuente } from '@/lib/datos/fuentes';

import { Enlace } from './Enlace';
import { Monto } from './Monto';

import estilos from './DatoOficial.module.css';

type Props = {
  titulo: string;
  queMide: string;
  indicador?: Indicador;
  valor?: string;
  periodo?: string;
  // Cuando no hay indicador que explique la ausencia (por ejemplo, una carrera sin ponderaciones cargadas).
  motivo?: string;
};
export function DatoOficial({ titulo, queMide, indicador, valor, periodo, motivo }: Props) {
  // Si hay indicador con valor pero quien llama olvidó pasar el texto, se trata como
  // sin dato: un valor en blanco nunca debe llegar a la pantalla.
  const sinDato = !valor || indicador?.valor === null;
  const periodoMostrado = periodo ?? indicador?.periodo;

  return (
    <article className={estilos.dato} data-sin-dato={sinDato || undefined} data-reveal="tarjeta" data-panel>
      <h3>{titulo}</h3>
      {sinDato ? (
        <>
          <p className={estilos.sinDato}>Sin datos suficientes</p>
          <p>{indicador && 'motivo_sin_dato' in indicador ? indicador.motivo_sin_dato : (motivo ?? 'Todavía no mostramos este dato en el portal.')}</p>
        </>
      ) : (
        <>
          <p className={estilos.valor} data-cifra={/\d/.test(valor) || undefined}><Monto texto={valor} /></p>
          <p>{queMide}</p>
          {indicador?.nivel === 'programa' ? <p>Este dato es de la carrera en toda la institución: no distingue sede ni jornada.</p> : null}
          {periodoMostrado ? <p>Período: {periodoLegible(periodoMostrado)}</p> : null}
          {indicador?.nota ? <p>{indicador.nota}</p> : null}
          {indicador ? (
            <p>
              Fuente:{' '}
              <Enlace href={indicador.url} aria-label={`Fuente de ${titulo}: ${nombreDeFuente(indicador.fuente)}`}>
                {nombreDeFuente(indicador.fuente)}
              </Enlace>
              {' '}· Consultada el <time dateTime={indicador.fecha_consulta}>{fechaLarga(indicador.fecha_consulta)}</time>
            </p>
          ) : <p>Todavía no tenemos la fuente de este dato.</p>}
        </>
      )}
    </article>
  );
}
