"""Genera lib/datos/admision-por-confirmar.json: variantes cuya vía de admisión 2027 no se sabe.

Sale SOLO de `datos/correcciones/vigencia_2026.csv`, filas con motivo `oferta_demre_2027` (ADR 0041): variantes
sin código DEMRE en la oferta 2026 de Mineduc para las que el DEMRE ofrece en 2027 una carrera de igual nombre,
institución y ciudad. Ninguna fuente oficial une ese código DEMRE con el código SIES de la variante, así que NO se
le asigna (regla 8 del diccionario: no se empareja por parecido de nombres). El sitio deja de decir que «se
ingresa directamente» y muestra el código y la página del DEMRE como pista para que la persona lo confirme.

Uso: python datos/generar_admision_por_confirmar.py
Solo biblioteca estándar de Python.
"""

import csv
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CORRECCIONES = RAIZ / "datos" / "correcciones" / "vigencia_2026.csv"
SALIDA = RAIZ / "lib" / "datos" / "admision-por-confirmar.json"
MOTIVO = "oferta_demre_2027"
REFERENCIA = re.compile(r"^código (\d+), página (\d+)$")


class ErrorDeLista(ValueError):
    pass


def construir(filas: list[dict]) -> dict:
    elegidas = [f for f in filas if f["motivo"] == MOTIVO]
    if not elegidas:
        raise ErrorDeLista(f"No hay filas con motivo {MOTIVO}")
    # Una sola fuente para todas: si alguna cambia de documento, se revisa a mano.
    for campo in ("fuente", "url", "fecha_consulta"):
        valores = {f[campo] for f in elegidas}
        if len(valores) != 1:
            raise ErrorDeLista(f"Las filas {MOTIVO} tienen más de un valor en «{campo}»: {sorted(valores)}")
    variantes = {}
    for f in elegidas:
        coincide = REFERENCIA.match(f["referencia"].strip())
        if not coincide:
            raise ErrorDeLista(f"Referencia ilegible en {f['codigo_sies']}: {f['referencia']!r}")
        if f["codigo_sies"] in variantes:
            raise ErrorDeLista(f"Código SIES repetido: {f['codigo_sies']}")
        variantes[f["codigo_sies"]] = {"codigo_demre": coincide.group(1), "pagina": int(coincide.group(2))}
    primera = elegidas[0]
    return {
        "fuente": primera["fuente"],
        "url": primera["url"],
        "fecha_consulta": primera["fecha_consulta"],
        "variantes": dict(sorted(variantes.items())),
    }


def texto(lista: dict) -> str:
    return json.dumps(lista, ensure_ascii=False, indent=2) + "\n"


def main(argv: list[str]) -> None:
    entrada = Path(argv[1]) if len(argv) > 1 else CORRECCIONES
    salida = Path(argv[2]) if len(argv) > 2 else SALIDA
    with entrada.open(encoding="utf-8", newline="") as archivo:
        lista = construir(list(csv.DictReader(archivo)))
    salida.write_text(texto(lista), encoding="utf-8", newline="\n")
    print(f"{len(lista['variantes'])} variantes en {salida}")


if __name__ == "__main__":
    main(sys.argv)
