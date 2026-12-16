"""Pruebas de la cuenta de carreras sin estudiantes nuevos en datos/exportar_transparencia.py."""

import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "datos"))

import exportar_transparencia  # noqa: E402

# Mismo formato que escribe el generador del lote 16 (ADR 0041), con códigos inventados.
LOTE = (
    "update programa_variante set recibe_estudiantes_nuevos = true where codigo_sies in ('A1', 'A2', 'A3');\n"
    "update programa_variante set recibe_estudiantes_nuevos = false where codigo_sies in ('B1', 'B2');\n"
    "update programa_variante set recibe_estudiantes_nuevos = null where codigo_sies in ('C1');\n"
)


class Vigencia(unittest.TestCase):
    def test_cuenta_los_codigos_de_cada_valor(self):
        with tempfile.TemporaryDirectory() as carpeta:
            lotes = Path(carpeta) / "lotes"
            lotes.mkdir()
            (lotes / "16_vigencia.sql").write_text(LOTE, encoding="utf-8")
            with mock.patch.object(exportar_transparencia, "PROCESADOS", Path(carpeta)):
                cuenta = exportar_transparencia.vigencia()["sin_estudiantes_nuevos"]
        self.assertEqual(cuenta["ocultas"], 2)
        self.assertEqual(cuenta["sin_dato"], 1)

    def test_sin_lote_no_inventa_la_cifra(self):
        with tempfile.TemporaryDirectory() as carpeta:
            with mock.patch.object(exportar_transparencia, "PROCESADOS", Path(carpeta)):
                self.assertEqual(exportar_transparencia.vigencia(), {})


if __name__ == "__main__":
    unittest.main()
