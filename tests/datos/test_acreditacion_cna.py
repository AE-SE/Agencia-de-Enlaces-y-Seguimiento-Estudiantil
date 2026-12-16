"""Acreditación consultada a mano en el buscador de la CNA (datos/acreditacion/)."""
import copy
import json
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "datos"))

from generar_lote_acreditacion_cna import ErrorDeAcreditacion, construir, validar  # noqa: E402

ARCHIVO = RAIZ / "datos" / "acreditacion" / "cna_2026-12-12.json"
BUSCADOR = "https://www.cnachile.cl/buscador-de-acreditaciones/"


class PruebasAcreditacionCna(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.datos = json.loads(ARCHIVO.read_text(encoding="utf-8"))
        cls.por_codigo = {i["codigo_oficial"]: i for i in cls.datos["instituciones"]}

    # Valores leídos a mano en BUSCADOR (pestaña Institucional) el 2026-12-12.
    def test_valores_verificados_en_la_cna(self):
        puc = self.por_codigo["86"]
        self.assertEqual((puc["anios"], puc["desde"], puc["hasta"]), (7, "2026-08-05", "2033-08-05"))
        talca = self.por_codigo["78"]
        self.assertEqual((talca["anios"], talca["desde"], talca["hasta"]), (7, "2026-06-11", "2033-06-11"))
        uss = self.por_codigo["39"]
        self.assertTrue(uss["en_proceso"])
        self.assertNotIn("anios", uss)

    def test_cubre_las_21_instituciones_vencidas_en_la_matricula_2026(self):
        self.assertEqual(len(self.por_codigo), 21)
        self.assertEqual(sum(i["en_proceso"] for i in self.datos["instituciones"]), 11)
        self.assertEqual(self.datos["fuente"]["url"], BUSCADOR)

    def test_el_lote_es_repetible_y_trae_fuente_url_y_fecha(self):
        lote = construir(self.datos)
        self.assertEqual(len(lote), 22)
        self.assertTrue(lote[0].startswith("insert into fuente"))
        for linea in lote:
            self.assertTrue(linea.endswith("do nothing;"), linea[:80])
        for linea in lote[1:]:
            self.assertIn(f"'{BUSCADOR}', '2026-12-12')", linea)
            self.assertIn("'estado al 2026-12-12'", linea)
        uss = next(linea for linea in lote if "codigo_oficial = '39'" in linea)
        self.assertIn("'acreditada', true, null, NULL, NULL", uss)

    def test_rechaza_anios_en_una_acreditacion_en_proceso(self):
        datos = copy.deepcopy(self.datos)
        datos["instituciones"][-1]["anios"] = 5
        with self.assertRaises(ErrorDeAcreditacion):
            validar(datos)

    def test_rechaza_fechas_que_no_suman_los_anios(self):
        datos = copy.deepcopy(self.datos)
        datos["instituciones"][0]["hasta"] = "2032-08-05"
        with self.assertRaises(ErrorDeAcreditacion):
            validar(datos)

    def test_rechaza_una_vigencia_que_no_incluye_la_consulta(self):
        datos = copy.deepcopy(self.datos)
        datos["instituciones"][0].update({"desde": "2018-12-01", "hasta": "2025-12-01"})
        with self.assertRaises(ErrorDeAcreditacion):
            validar(datos)

    def test_rechaza_una_institucion_repetida(self):
        datos = copy.deepcopy(self.datos)
        datos["instituciones"].append(dict(datos["instituciones"][0]))
        with self.assertRaises(ErrorDeAcreditacion):
            validar(datos)


if __name__ == "__main__":
    unittest.main()
