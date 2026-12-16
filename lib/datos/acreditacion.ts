// Cómo se explica la acreditación de una institución en la ficha de sus carreras.
// Los datos llegan de Mineduc o de la CNA (lib/datos/carreras.ts, AcreditacionInstitucion). Aquí solo
// se ordenan en frases. La acreditación es una situación fechada: la tarjeta dice su período y su
// fuente, y siempre enlaza a la CNA para confirmar la vigente.
import type { AcreditacionInstitucion } from './carreras.ts';
import { fechaLarga } from './fechas.ts';
import type { TipoInstitucion } from './tipos.ts';

export type EnlaceDeAcreditacion = { texto: string; href: string };

export type VistaDeAcreditacion = {
  // Lo que se lee grande: «7 años», «No acreditada», «Bajo tutela», «En renovación».
  valor: string;
  detalles: string[];
  // Algo que la persona debe saber antes de fiarse del dato (por ejemplo, que su fecha de término ya pasó).
  aviso?: string;
  enlaces: EnlaceDeAcreditacion[];
};

export const ENLACE_CNA: EnlaceDeAcreditacion = { texto: 'Confirmar en el sitio de la CNA', href: 'https://www.cnachile.cl/' };
// Ley 20.910, que crea los quince centros de formación técnica estatales; su artículo tercero los pone bajo tutela.
export const ENLACE_LEY_20910: EnlaceDeAcreditacion = { texto: 'Ley 20.910, en LeyChile', href: 'https://www.bcn.cl/leychile/navegar?idNorma=1088775' };

// Ley 20.129, artículo 16 bis: desde que empieza el proceso, la acreditación vigente se prorroga hasta la resolución final.
export const ENLACE_LEY_20129: EnlaceDeAcreditacion = { texto: 'Ley 20.129, en LeyChile', href: 'https://www.bcn.cl/leychile/navegar?idNorma=255323' };

export function describirAcreditacion(acreditacion: AcreditacionInstitucion, tipo: TipoInstitucion, hoy: string): VistaDeAcreditacion {
  // El período y la fecha de consulta van junto a la fuente, en la tarjeta: aquí solo se recuerda que cambia.
  const nota = 'La acreditación puede cambiar.';
  const enlaces = [ENLACE_CNA];

  if (acreditacion.estado === 'acreditada' && acreditacion.en_proceso) {
    return {
      valor: 'En renovación',
      detalles: [
        'La CNA la informa como acreditada, en proceso de renovación. Por ley, su acreditación sigue vigente hasta que la CNA decida (Ley 20.129, artículo 16 bis).',
        'La CNA no publica años ni fechas mientras decide.',
        nota,
      ],
      enlaces: [ENLACE_CNA, ENLACE_LEY_20129],
    };
  }

  if (acreditacion.estado === 'no_acreditada') {
    return { valor: 'No acreditada', detalles: ['Mineduc informa que la institución no está acreditada.', nota], enlaces };
  }

  if (acreditacion.estado === 'bajo_tutela') {
    const detalles = ['Mineduc informa esta institución como «bajo tutela».'];
    if (tipo === 'centro_formacion_tecnica') {
      detalles.push('Los centros de formación técnica estatales son tutelados y acompañados por una universidad del Estado.');
      enlaces.push(ENLACE_LEY_20910);
    }
    return { valor: 'Bajo tutela', detalles: [...detalles, nota], enlaces };
  }

  const anios = acreditacion.anios;
  const duracion = anios === null ? '' : ` por ${anios} ${anios === 1 ? 'año' : 'años'}`;
  const rango = acreditacion.desde && acreditacion.hasta
    ? `desde el ${fechaLarga(acreditacion.desde)} hasta el ${fechaLarga(acreditacion.hasta)}`
    : acreditacion.hasta ? `hasta el ${fechaLarga(acreditacion.hasta)}` : '';
  const termino = acreditacion.hasta;

  // Una fecha de término ya pasada no prueba que la acreditación terminó: si la institución inició su
  // renovación a tiempo, sigue vigente (Ley 20.129, art. 16 bis). Por eso no se muestra ni como vigente
  // ni como terminada: se pide confirmarla en la CNA.
  if (termino && termino < hoy) {
    return {
      valor: 'Por confirmar',
      detalles: [`Según esta fuente, acreditada${duracion} ${rango}.`, nota],
      aviso: `Esa fecha de término ya pasó. La institución puede haber renovado su acreditación o estar renovándola: confírmalo en la CNA.`,
      enlaces,
    };
  }

  const detalles = rango ? [`Acreditada ${rango}.`, nota] : [nota];
  return { valor: anios === null ? 'Acreditada' : `${anios} ${anios === 1 ? 'año' : 'años'}`, detalles, enlaces };
}
