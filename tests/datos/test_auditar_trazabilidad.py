import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('auditoria', Path(__file__).resolve().parents[2] / 'scripts/auditar_trazabilidad.py')
auditoria = importlib.util.module_from_spec(spec)
spec.loader.exec_module(auditoria)


class PruebaTrazabilidad(unittest.TestCase):
    def test_separa_bloques_y_no_lee_scripts(self):
        ficha = auditoria.Ficha()
        ficha.feed('<article><h3>Arancel</h3><p>$1.000</p><script>dato falso</script></article><article data-sin-dato="true"><h3>Vacantes</h3><p>Sin datos suficientes: la fuente no publica este valor.</p></article>')
        self.assertEqual(len(ficha.bloques), 2)
        self.assertNotIn('dato falso', ficha.bloques[0]['texto'])
        self.assertTrue(auditoria.controles(ficha.bloques[1])['motivo_sin_dato'])

    def test_presencia_de_traza_no_equivale_a_exactitud(self):
        bloque = {'titulo': 'Arancel', 'sin_dato': False, 'texto': 'Período: 2026. Consultada el 4 de diciembre de 2026', 'enlaces': ['https://datosabiertos.mineduc.cl/fuente.csv']}
        resultado = auditoria.controles(bloque)
        self.assertTrue(resultado['fuente_oficial_enlazada'])
        self.assertTrue(resultado['fecha_visible'])
        self.assertTrue(resultado['periodo_visible'])
        self.assertNotIn('exactitud', resultado)
        bloque['enlaces'] = ['https://mineduc.cl.ejemplo.com/falso']
        self.assertFalse(auditoria.controles(bloque)['fuente_oficial_enlazada'])

    def test_sin_dato_requiere_explicacion(self):
        bloque = {'titulo': 'Vacantes', 'sin_dato': True, 'texto': 'Vacantes Sin datos suficientes', 'enlaces': []}
        self.assertFalse(auditoria.controles(bloque)['motivo_sin_dato'])
        self.assertFalse(auditoria.controles(bloque)['fuente_oficial_enlazada'])


if __name__ == '__main__':
    unittest.main()
