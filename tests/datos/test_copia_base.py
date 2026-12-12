"""Pruebas de scripts/copia_base.py sin base de datos: retención, destino y lectura de .env."""
import os
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "scripts"))

import copia_base as c  # noqa: E402


class Retencion(unittest.TestCase):
    def test_conserva_las_cuatro_mas_recientes(self):
        nombres = [f"base-2026-12-{d:02d}_120000.dump" for d in (5, 26, 12, 19, 1)]
        self.assertEqual(c.sobrantes(nombres, 4), ["base-2026-12-01_120000.dump"])

    def test_ignora_otros_archivos(self):
        nombres = ["base-2026-12-01_120000.dump.sha256", "notas.txt", "base-2026-12-01_120000.dump.parcial",
                   "base-2026-12-01_120000.dump"]
        self.assertEqual(c.sobrantes(nombres, 4), [])

    def test_con_menos_copias_no_borra(self):
        self.assertEqual(c.sobrantes(["base-2026-12-12_170000.dump"], 4), [])


class Destino(unittest.TestCase):
    def test_rechaza_carpetas_dentro_del_repositorio(self):
        self.assertTrue(c.dentro_del_repo(c.RAIZ / "datos" / "copias"))
        self.assertTrue(c.dentro_del_repo(c.RAIZ))

    def test_acepta_carpetas_fuera(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertFalse(c.dentro_del_repo(Path(d)))


class EnvLocal(unittest.TestCase):
    def test_lee_valores_sin_comentarios_ni_comillas(self):
        with tempfile.TemporaryDirectory() as d:
            ruta = Path(d) / ".env.local"
            ruta.write_text('# SUPABASE_DB_URL=comentada\nOTRA=1\nSUPABASE_DB_URL="postgresql://u:p@h:5432/db"\n',
                            encoding="utf-8")
            self.assertEqual(c.leer_env_local(ruta)["SUPABASE_DB_URL"], "postgresql://u:p@h:5432/db")

    def test_no_imprime_la_cadena(self):
        url = "postgresql://u:secreta@h:5432/db"
        self.assertNotIn("secreta", c.ocultar(f"error al conectar a {url}", url))

    def test_la_clave_va_aparte(self):
        sin_clave, clave = c.separar_clave("postgresql://postgres.ref:p%40ss@h.pooler.supabase.com:5432/postgres")
        self.assertEqual(sin_clave, "postgresql://postgres.ref@h.pooler.supabase.com:5432/postgres")
        self.assertEqual(clave, "p@ss")
        self.assertEqual(c.separar_clave("postgresql://postgres@localhost:5433/db"), ("postgresql://postgres@localhost:5433/db", ""))

    def test_oculta_la_clave_sola_y_codificada(self):
        url = "postgresql://u:p%40ss@h:5432/db"
        texto = c.ocultar("fallo con p@ss y con p%40ss", url, "p@ss")
        self.assertNotIn("p@ss", texto)
        self.assertNotIn("p%40ss", texto)

    def test_lee_env_con_bom(self):
        with tempfile.TemporaryDirectory() as d:
            ruta = Path(d) / ".env.local"
            ruta.write_text("SUPABASE_DB_URL=postgresql://h/db\n", encoding="utf-8-sig")
            self.assertIn("SUPABASE_DB_URL", c.leer_env_local(ruta))

    def test_avisa_los_corchetes_sin_mostrar_la_clave(self):
        with self.assertRaises(ValueError) as e:
            c.separar_clave("postgresql://postgres.ref:[secreta]@h.pooler.supabase.com:5432/postgres")
        self.assertIn("corchetes", str(e.exception))
        self.assertNotIn("secreta", str(e.exception))
        self.assertTrue(e.exception.__suppress_context__)


if __name__ == "__main__":
    unittest.main()
