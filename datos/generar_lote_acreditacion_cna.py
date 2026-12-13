"""Genera el lote de acreditación institucional consultada a mano en el buscador de la CNA.

Entrada: un archivo versionado de `datos/acreditacion/` (por ejemplo `cna_2026-12-12.json`).
Salida: `17_acreditacion_cna.sql` en la carpeta indicada (por defecto `datos/procesados/lotes/`).

Cada institución recibe una fila nueva en `acreditacion_institucion` con `situacion_al` igual a la
fecha de consulta; el sitio usa la fila más reciente de cada institución, así que la de Mineduc queda
como historia. Repetible: `on conflict do nothing` por (institución, fecha). La CNA no publica años ni
fechas de una acreditación «en proceso»: esas filas van sin años ni fechas, con `en_proceso = true`
(migración 20261212120000).

Uso: python datos/generar_lote_acreditacion_cna.py datos/acreditacion/cna_2026-12-12.json [--salida carpeta]
"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "datos"))
from generar_lotes import sql_fecha, sql_texto  # noqa: E402


class ErrorDeAcreditacion(ValueError):
    pass


def validar(datos: dict) -> list[dict]:
    """Revisa el archivo antes de escribir nada. Devuelve las filas listas para el lote."""
    fuente = datos["fuente"]
    if not fuente["url"].startswith("https://www.cnachile.cl/"):
        raise ErrorDeAcreditacion(f"la URL no es de la CNA: {fuente['url']}")
    consulta = date.fromisoformat(datos["fecha_consulta"])
    vistos: set[str] = set()
    filas = []
    for i in datos["instituciones"]:
        codigo = i["codigo_oficial"]
        if codigo in vistos:
            raise ErrorDeAcreditacion(f"institución repetida: {codigo}")
        vistos.add(codigo)
        if i["en_proceso"]:
            if any(i.get(campo) is not None for campo in ("anios", "desde", "hasta")):
                raise ErrorDeAcreditacion(f"la CNA no publica años ni fechas de una acreditación en proceso: {codigo}")
            filas.append({"codigo": codigo, "en_proceso": True, "anios": None, "desde": None, "hasta": None})
            continue
        anios, desde, hasta = i["anios"], date.fromisoformat(i["desde"]), date.fromisoformat(i["hasta"])
        if not 1 <= anios <= 7:
            raise ErrorDeAcreditacion(f"años fuera de rango en {codigo}: {anios}")
        if hasta.year - desde.year != anios or (hasta.month, hasta.day) != (desde.month, desde.day):
            raise ErrorDeAcreditacion(f"las fechas de {codigo} no suman {anios} años: {desde} a {hasta}")
        if not desde <= consulta <= hasta:
            raise ErrorDeAcreditacion(f"la vigencia de {codigo} no incluye la fecha de consulta: {desde} a {hasta}")
        filas.append({"codigo": codigo, "en_proceso": False, "anios": anios, "desde": i["desde"], "hasta": i["hasta"]})
    return filas


def construir(datos: dict) -> list[str]:
    filas = validar(datos)
    fuente, consulta = datos["fuente"], datos["fecha_consulta"]
    fuente_id = (
        f"(select id from fuente where organismo = {sql_texto(fuente['organismo'])} "
        f"and nombre = {sql_texto(fuente['nombre'])})"
    )
    lote = [
        "insert into fuente (organismo, nombre, url, terminos_de_uso, terminos_revisados_el) values ("
        f"{sql_texto(fuente['organismo'])}, {sql_texto(fuente['nombre'])}, {sql_texto(fuente['url'])}, "
        "'Sin términos ni licencia de reutilización publicados; se consulta a mano (docs/fuentes.md)', "
        f"{sql_fecha(consulta)}) on conflict (organismo, nombre) do nothing;"
    ]
    periodo = f"estado al {consulta}"
    for f in filas:
        lote.append(
            "insert into acreditacion_institucion (institucion_id, estado, en_proceso, anios, desde, hasta, "
            "situacion_al, periodo, fuente_id, url, fecha_consulta) values ("
            f"(select id from institucion where codigo_oficial = {sql_texto(f['codigo'])}), 'acreditada', "
            f"{'true' if f['en_proceso'] else 'false'}, {f['anios'] if f['anios'] else 'null'}, "
            f"{sql_fecha(f['desde'] or '')}, {sql_fecha(f['hasta'] or '')}, {sql_fecha(consulta)}, "
            f"{sql_texto(periodo)}, {fuente_id}, {sql_texto(fuente['url'])}, {sql_fecha(consulta)}) "
            "on conflict (institucion_id, situacion_al) do nothing;"
        )
    return lote


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("archivo", type=Path)
    ap.add_argument("--salida", type=Path, default=RAIZ / "datos" / "procesados" / "lotes")
    a = ap.parse_args(argv)
    datos = json.loads(a.archivo.read_text(encoding="utf-8"))
    lote = construir(datos)
    a.salida.mkdir(parents=True, exist_ok=True)
    destino = a.salida / "17_acreditacion_cna.sql"
    # Una sola transacción: si falta una institución o la fuente, no queda nada a medias.
    destino.write_text("begin;\n" + "\n".join(lote) + "\ncommit;\n", encoding="utf-8")
    en_proceso = sum(1 for i in datos["instituciones"] if i["en_proceso"])
    print(f"Leídas: {len(datos['instituciones'])} instituciones. Con período nuevo: "
          f"{len(datos['instituciones']) - en_proceso}. En proceso: {en_proceso}. Una fila inválida detiene el script.")
    print(f"Lote: {destino} ({len(lote)} instrucciones, 1 de fuente)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
