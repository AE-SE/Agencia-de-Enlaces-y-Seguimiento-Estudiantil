'use client';

import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';

import { CabeceraInterior } from '@/app/_componentes/CabeceraInterior';
import { Enlace } from '@/app/_componentes/Enlace';
import { calcularSimulacion, type PuntajesSimulador } from '@/lib/calculos/2027/simulador';
import type { Carrera, RequisitoAdmision } from '@/lib/datos/carreras';
import { fechaLarga, periodoLegible } from '@/lib/datos/fechas';
import { nombreDeFuente } from '@/lib/datos/fuentes';
import { textoParaLectura } from '@/lib/datos/texto';
import { codigosRepetidos, textoDeVersion } from '@/lib/datos/version-plan';

import estilos from './simulador.module.css';

type Puntajes = Record<'nem' | 'ranking' | 'lectora' | 'm1' | 'm2' | 'historia' | 'ciencias', string>;

const VACIO: Puntajes = { nem: '', ranking: '', lectora: '', m1: '', m2: '', historia: '', ciencias: '' };

const CAMPOS = [
  { id: 'nem', etiqueta: 'Puntaje de notas de enseñanza media (NEM)', ayuda: 'Ingresa el puntaje oficial que recibiste.' },
  { id: 'ranking', etiqueta: 'Puntaje Ranking', ayuda: 'Compara tus notas con las de generaciones anteriores de tu colegio. Ingresa tu puntaje oficial.' },
  { id: 'lectora', etiqueta: 'Competencia Lectora', ayuda: 'Escribe tu puntaje de la prueba.' },
  { id: 'm1', etiqueta: 'Matemática 1', ayuda: 'Escribe tu puntaje de la prueba.' },
  { id: 'm2', etiqueta: 'Matemática 2', ayuda: 'Esta carrera la pide. Escribe tu puntaje de la prueba.' },
  { id: 'historia', etiqueta: 'Historia y Ciencias Sociales', ayuda: 'Esta carrera la pide. Escribe tu puntaje de la prueba.' },
  { id: 'ciencias', etiqueta: 'Ciencias', ayuda: 'Esta carrera la pide. Escribe tu puntaje de la prueba.' },
] as const;

const PONDERACION_POR_CAMPO: Record<keyof Puntajes, keyof RequisitoAdmision> = {
  nem: 'nem', ranking: 'ranking', lectora: 'competencia_lectora', m1: 'matematica_1',
  m2: 'matematica_2', historia: 'historia_cs_sociales', ciencias: 'ciencias',
};

class ErrorDeCampo extends RangeError {
  constructor(readonly campo: keyof Puntajes, mensaje: string) {
    super(mensaje);
  }
}

function numero(valor: string, etiqueta: string, requerido: boolean, campo: keyof Puntajes): number | null {
  if (valor.trim() === '') {
    if (requerido) throw new ErrorDeCampo(campo, `Falta tu puntaje de ${etiqueta}. Escríbelo para calcular.`);
    return null;
  }
  if (!/^\d+$/u.test(valor)) {
    throw new ErrorDeCampo(campo, `Tu puntaje de ${etiqueta} debe tener solo dígitos, entre 100 y 1.000.`);
  }
  const resultado = Number(valor);
  if (resultado < 100 || resultado > 1000) {
    throw new ErrorDeCampo(campo, `Tu puntaje de ${etiqueta} debe estar entre 100 y 1.000.`);
  }
  return resultado;
}

function ponderacion(requisito: RequisitoAdmision, nombre: keyof RequisitoAdmision): number {
  const valor = requisito[nombre];
  return typeof valor === 'number' ? valor : 0;
}

function calcular(carrera: Carrera, puntajes: Puntajes) {
  const requisito = carrera.requisito_admision;
  if (!requisito) throw new RangeError('Esta carrera aún no tiene ponderaciones oficiales cargadas para simular.');

  const nem = numero(puntajes.nem, 'NEM', ponderacion(requisito, 'nem') > 0, 'nem');
  const ranking = numero(puntajes.ranking, 'Ranking', ponderacion(requisito, 'ranking') > 0, 'ranking');
  const lectora = numero(puntajes.lectora, 'Competencia Lectora', ponderacion(requisito, 'competencia_lectora') > 0, 'lectora');
  const m1 = numero(puntajes.m1, 'Matemática 1', ponderacion(requisito, 'matematica_1') > 0, 'm1');
  const m2 = numero(puntajes.m2, 'Matemática 2', ponderacion(requisito, 'matematica_2') > 0, 'm2');
  const historia = numero(puntajes.historia, 'Historia y Ciencias Sociales', ponderacion(requisito, 'historia_cs_sociales') > 0 && !requisito.historia_o_ciencias, 'historia');
  const ciencias = numero(puntajes.ciencias, 'Ciencias', ponderacion(requisito, 'ciencias') > 0 && !requisito.historia_o_ciencias, 'ciencias');
  if (requisito.historia_o_ciencias && historia === null && ciencias === null) {
    throw new ErrorDeCampo('historia', 'Escribe tu puntaje de Historia y Ciencias Sociales o de Ciencias para calcular.');
  }

  const puntajesNumericos: PuntajesSimulador = { nem, ranking, lectora, m1, m2, historia, ciencias };
  return calcularSimulacion(requisito, puntajesNumericos);
}

export function Simulador({ carreras, busqueda, errorAlCargar }: { carreras: Carrera[]; busqueda: string; errorAlCargar: boolean }) {
  const disponibles = useMemo(() => carreras.filter((carrera) => {
    const requisito = carrera.requisito_admision;
    return requisito && ponderacion(requisito, 'prueba_especial') === 0 && ponderacion(requisito, 'asignacion_especial_pedagogia') === 0;
  }), [carreras]);
  // Ofertas con la misma carrera, institución, sede y jornada: solo las distingue la versión del plan.
  const repetidos = useMemo(() => codigosRepetidos(disponibles), [disponibles]);
  const [codigo, setCodigo] = useState(disponibles[0]?.codigo_sies ?? '');
  const [puntajes, setPuntajes] = useState<Puntajes>(VACIO);
  const [estimacion, setEstimacion] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [campoConError, setCampoConError] = useState<keyof Puntajes | null>(null);
  const [resultado, setResultado] = useState<{ puntajePonderado: number; cumpleMinimos: boolean | null } | null>(null);
  const carrera = disponibles.find((item) => item.codigo_sies === codigo);
  const camposVisibles = CAMPOS.filter(({ id }) => {
    const requisito = carrera?.requisito_admision;
    if (!requisito) return false;
    if (requisito.historia_o_ciencias && (id === 'historia' || id === 'ciencias')) return true;
    return ponderacion(requisito, PONDERACION_POR_CAMPO[id]) > 0;
  });

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensaje('');
    setCampoConError(null);
    setResultado(null);
    if (!carrera) {
      setMensaje('Elige una carrera con ponderaciones oficiales para calcular.');
      return;
    }
    try {
      setResultado(calcular(carrera, puntajes));
    } catch (causa) {
      if (causa instanceof ErrorDeCampo) {
        setCampoConError(causa.campo);
        document.getElementById(causa.campo)?.focus();
      }
      setMensaje(causa instanceof Error ? causa.message : 'No pudimos calcular tu puntaje. Revisa los datos ingresados.');
    }
  }

  const corte = carrera?.indicadores.find((indicador) => indicador.tipo === 'puntaje_corte');
  const formato = (valor: number) => new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 }).format(valor);

  return (
    <div data-pagina-interior>
      <CabeceraInterior pagina="simulador" titulo="Simula tu puntaje">
        <p>Primero busca tu carrera. Después escribe tus puntajes de la Prueba de Acceso a la Educación Superior (PAES).</p>
        <p>Este cálculo es una orientación. No confirma tu selección ni tu matrícula.</p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina" className={estilos.pagina}>

        {errorAlCargar ? <p className={estilos.error} role="alert">No pudimos cargar las carreras. Inténtalo de nuevo más tarde.</p> : null}

        <form className={estilos.formulario} action="/simulador" method="get">
          <label htmlFor="busqueda">Busca tu carrera</label>
          <input id="busqueda" name="q" defaultValue={busqueda} />
          <button className={estilos.secundario} type="submit">Buscar carrera</button>
        </form>

        {/* El cálculo ocurre en el dispositivo: sin JavaScript el botón no hace nada, y la ficha sí muestra las ponderaciones. */}
        <noscript><p>Tu navegador tiene JavaScript desactivado. Sin él no podemos calcular tu puntaje. Puedes ver las ponderaciones oficiales de cada carrera en su ficha, desde el <Enlace href="/carreras">explorador</Enlace>.</p></noscript>

        <form className={estilos.formulario} onSubmit={enviar} noValidate>
          <fieldset>
            <legend>Elige una carrera</legend>
            {disponibles.length ? (
              <>
                <label htmlFor="carrera">Carrera con ponderaciones oficiales</label>
                <select id="carrera" value={codigo} onChange={(evento) => setCodigo(evento.target.value)}>
                  {disponibles.map((item) => <option key={item.codigo_sies} value={item.codigo_sies}>{[item.carrera, item.institucion.nombre, item.sede, item.jornada, ...(repetidos.has(item.codigo_sies) ? [textoDeVersion(item.codigo_sies)] : [])].map(textoParaLectura).join(' · ')}</option>)}
                </select>
              </>
            ) : <p>{busqueda ? 'No encontramos carreras con ponderaciones oficiales para esa búsqueda.' : 'Escribe el nombre de tu carrera.'}</p>}
            <p>Mostramos carreras que se pueden calcular solo con puntajes PAES. Algunas no aparecen porque requieren una prueba distinta de la PAES o un proceso especial para asignar cupos en pedagogía. ¿No aparece la que buscas? <Link href="/carreras">Búscala en el explorador</Link>.</p>
          </fieldset>

          <fieldset>
            <legend>Escribe tus puntajes</legend>
            <p>Todos los puntajes van de 100 a 1.000. Solo pedimos los que usa la carrera elegida.</p>
            <label className={estilos.casilla}>
              <input type="checkbox" checked={estimacion} onChange={(evento) => setEstimacion(evento.target.checked)} />
              Aún no doy la PAES: usaré puntajes estimados
            </label>
            {camposVisibles.map(({ id, etiqueta, ayuda }) => (
              <div key={id} className={estilos.campo}>
                <label htmlFor={id}>{etiqueta}</label>
                <input id={id} inputMode="numeric" pattern="[0-9]+" value={puntajes[id]} onChange={(evento) => { setPuntajes({ ...puntajes, [id]: evento.target.value }); if (campoConError === id) { setCampoConError(null); setMensaje(''); } }} aria-invalid={campoConError === id} aria-describedby={`${id}-ayuda${campoConError === id && mensaje ? ' error-puntaje' : ''}`} />
                <p id={`${id}-ayuda`}>{carrera?.requisito_admision?.historia_o_ciencias && (id === 'historia' || id === 'ciencias') ? 'Esta carrera pide Historia y Ciencias Sociales o Ciencias: basta con una.' : ayuda}</p>
              </div>
            ))}
          </fieldset>

          <button className={estilos.principal} type="submit" disabled={!carrera}>Calcular mi puntaje</button>
        </form>

        {mensaje ? <p id="error-puntaje" className={estilos.error} role="alert">{mensaje}</p> : null}
        {resultado && carrera?.requisito_admision ? (
          <section className={estilos.resultado} aria-live="polite" aria-labelledby="resultado">
            <h2 id="resultado">Tu puntaje ponderado simulado: <span>{formato(resultado.puntajePonderado)}</span></h2>
            {estimacion ? <p>Usaste puntajes estimados. El resultado puede cambiar cuando tengas tus puntajes oficiales.</p> : null}
            {corte?.valor !== null && corte?.valor !== undefined ? (
              <>
                <p>El año pasado, la última persona seleccionada por la vía regular tuvo {formato(corte.valor)}. Con tus puntajes simulados tendrías {formato(resultado.puntajePonderado)}.</p>
                {/* El corte no lo publica el DEMRE: lo calculamos con sus bases abiertas, y toda cifra nuestra se rotula (AGENTS.md 2.1), igual que en la ficha. */}
                <p>Fuente: elaboración propia con <a href={corte.url}>{nombreDeFuente(corte.fuente)}</a> · {periodoLegible(corte.periodo)} · consultada el {fechaLarga(corte.fecha_consulta)}.</p>
                <p>Las ponderaciones de ese año pudieron ser distintas.</p>
              </>
            ) : <p>No hay un puntaje de corte oficial cargado para comparar esta carrera.</p>}
            {resultado.cumpleMinimos === null ? <p className={estilos.aviso}>No pudimos revisar los puntajes mínimos de esta carrera.</p> : null}
            {resultado.cumpleMinimos === false ? <p className={estilos.aviso}>Con estos puntajes no cumples uno o más mínimos publicados para esta carrera.</p> : null}
            <p>Fuente de ponderaciones: <a href={carrera.requisito_admision.url}>{nombreDeFuente(carrera.requisito_admision.fuente)}</a> · {periodoLegible(carrera.requisito_admision.periodo)} · consultada el {fechaLarga(carrera.requisito_admision.fecha_consulta)}.</p>
            <p>No guardamos esta simulación.</p>
          </section>
        ) : null}
      </main>
    </div>
  );
}
