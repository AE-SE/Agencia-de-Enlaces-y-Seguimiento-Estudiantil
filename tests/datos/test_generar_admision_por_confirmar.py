import csv
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "datos"))

import generar_admision_por_confirmar as g  # noqa: E402

FILA = {
    "codigo_sies": "I1S1C1J1V1",
    "motivo": "oferta_demre_2027",
    "fuente": "DEMRE, Oferta",
    "url": "https://demre.cl/oferta.pdf",
    "referencia": "código 12102, página 19",
    "fecha_consulta": "2026-12-02",
    "observacion": "",
}


class PruebasAdmisionPorConfirmar(unittest.TestCase):
    def test_toma_solo_las_filas_de_la_oferta_demre(self):
        otra = {**FILA, "codigo_sies": "I2S1C1J1V1", "motivo": "contradiccion_oficial", "referencia": "97 estudiantes"}
        lista = g.construir([FILA, otra])
        self.assertEqual(lista["variantes"], {"I1S1C1J1V1": {"codigo_demre": "12102", "pagina": 19}})
        self.assertEqual((lista["fuente"], lista["url"], lista["fecha_consulta"]), ("DEMRE, Oferta", "https://demre.cl/oferta.pdf", "2026-12-02"))

    def test_una_referencia_ilegible_detiene(self):
        with self.assertRaises(g.ErrorDeLista):
            g.construir([{**FILA, "referencia": "página 19"}])

    def test_dos_fuentes_distintas_detienen(self):
        with self.assertRaises(g.ErrorDeLista):
            g.construir([FILA, {**FILA, "codigo_sies": "I3S1C1J1V1", "url": "https://demre.cl/otra.pdf"}])

    def test_un_codigo_repetido_detiene(self):
        with self.assertRaises(g.ErrorDeLista):
            g.construir([FILA, FILA])

    def test_el_json_del_sitio_esta_al_dia_con_las_correcciones(self):
        # Si alguien edita vigencia_2026.csv sin volver a generar, esta prueba lo avisa.
        with g.CORRECCIONES.open(encoding="utf-8", newline="") as archivo:
            lista = g.construir(list(csv.DictReader(archivo)))
        self.assertEqual(g.SALIDA.read_text(encoding="utf-8"), g.texto(lista))
        self.assertEqual(len(lista["variantes"]), 15)


if __name__ == "__main__":
    unittest.main()
