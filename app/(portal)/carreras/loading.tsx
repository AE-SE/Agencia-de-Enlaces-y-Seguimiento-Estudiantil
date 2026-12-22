import { CabeceraInterior } from '@/app/_componentes/CabeceraInterior';
import { TarjetasDeEspera } from './_componentes/CargaExplorador';
import estilos from './_componentes/Explorador.module.css';

export default function CargandoCarreras() {
  return (
    <div className={estilos.explorador} data-pagina-interior>
      <CabeceraInterior pagina="carreras" titulo="Explora carreras">
        <p>Escribe la carrera, la institución o la comuna, y filtra por región, tipo de institución o jornada.</p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina">
        <div className={estilos.contenido}>
          <p role="status" className={estilos.estadoCarga}>Cargando carreras…</p>
          <TarjetasDeEspera />
        </div>
      </main>
    </div>
  );
}
