"""Exporta lo que muestra la página /transparencia a lib/datos/transparencia.json.

Origen (nada se escribe a mano aquí; si falta un dato, se omite):
  datos/registro_descargas.md          fuentes, cobertura por proceso, archivo retirado y «Pendiente de fuente»
  datos/procesados/*_reporte.json      conteos de cada proceso (oferta, empleabilidad, demre, carga)
  datos/procesados/comparaciones_empleabilidad.json   conteos de las comparaciones (elaboración propia)
  datos/verificacion/*.csv, README.md  verificación a mano de la carga del DEMRE
  datos/correcciones/*.csv             correcciones con respaldo
Esas carpetas, salvo verificacion y correcciones, no se versionan; el JSON de lib/datos/ sí.
No exporta nombres de instituciones ni de carreras (los reportes traen ejemplos con nombres: se ignoran).
La fecha de cada corrida es la de modificación del reporte: si se copia el archivo, hay que regenerarlo.

Uso (desde la raíz del repositorio):  python datos/exportar_transparencia.py
Solo biblioteca estándar de Python.
"""

import csv
import json
import re
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
PROCESADOS = RAIZ / "procesados"
DESTINO = RAIZ.parent / "lib" / "datos" / "transparencia.json"

# Motivos tal como los escriben los cargadores, con la etiqueta que ve la persona. Los reportes traen
# «�» en lugar de las tildes en sus claves, así que se recupera el motivo comparando con comodín.
MOTIVOS = {
    "fuera de alcance: no es pregrado (postgrado o postítulo)": "Descartadas por no ser de pregrado (postgrado o postítulo)",
    "fila con código, carrera genérica o tipo de institución ilegible": "Descartadas por tener ilegible el código, la carrera genérica o el tipo de institución",
    "nombre o lugar de fila partida en el PDF: revisar a mano": "No cargadas por fila partida en el PDF (quedan para revisión manual)",
    # 12017 en la edición del 13-nov: «10 10» sin la «o» de historia o ciencias
    "las ponderaciones suman 110, no 100": "No cargadas porque sus ponderaciones no suman 100 (quedan para revisión manual)",
}

# Qué parte del sitio alimenta cada archivo, en palabras de la persona. El registro no lo dice con este
# detalle: sale de docs/datos/diccionario.md y del registro de descargas. Un archivo sin entrada se omite.
ALIMENTA = {
    "db_31_0_text.zip": "El explorador de ocupaciones (/ocupaciones): el perfil de intereses de cada ocupación.",
    "spanish_taxonomy.zip": "El explorador de ocupaciones (/ocupaciones): los títulos en español de las ocupaciones.",
    "Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx": "La ficha de carrera: empleabilidad, ingreso, retención y duración real, y las comparaciones de empleabilidad (elaboración propia).",
    "Metodologia-Buscador-Empleabilidad-e-Ingresos_2026-2027.pdf": "Respaldo: define qué mide cada indicador de empleabilidad e ingresos de la ficha.",
    "Metodologia-Estadisticas-por-Carrera_2025-2026.pdf": "Respaldo; ningún proceso lo usa directamente.",
    "Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx": "Consulta de respaldo: se usó para contrastar la duración formal de las carreras y para la muestra de verificación de la oferta.",
    "Glosario_Oferta_Academica_2010_al_2026_SIES_WEB_EE-1.pdf": "Consulta de respaldo: define «Duración Estudios», «Duración Titulación» y «Duración Total» de la oferta del SIES.",
    "Matricula-Ed-Superior-2026.rar": "La oferta de carreras: institución, sede, jornada, duración formal y arancel de la ficha, el explorador y el comparador.",
    "2027-26-09-24-oferta-definitiva-carreras-p2027.pdf": "Las ponderaciones, los requisitos y las vacantes para postular de la ficha de carrera.",
    "PROCESO-DE-ADMISIÓN-2026-POSTULACIÓN-19-01-2026T11-16-18.rar": "Las estadísticas de la selección de 2026. El puntaje de la última persona seleccionada se valida con las «Estadísticas de Selección» bajadas el 17 de noviembre de 2026, junto con el Archivo D.",
    "ArchivoD_Adm2026REG.csv": "El puntaje de la última persona seleccionada de la ficha de carrera (elaboración propia), calculado con el «Archivo D» y validado con las «Estadísticas de Selección».",
}

# Fila de docs/fuentes.md (columna «Términos de uso») que corresponde a cada archivo. La metodología de
# estadísticas por carrera no tiene fila propia: es del mismo sitio que Mi Futuro.
TERMINOS = {
    "db_31_0_text.zip": "O*NET 31.0 Database",
    "spanish_taxonomy.zip": "O*NET 31.0 Database",
    "Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx": "Mi Futuro",
    "Metodologia-Buscador-Empleabilidad-e-Ingresos_2026-2027.pdf": "Metodología del Buscador de Empleabilidad e Ingresos 2026-2027",
    "Metodologia-Estadisticas-por-Carrera_2025-2026.pdf": "Mi Futuro",
    "Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx": "Bases de datos de oferta académica",
    "Glosario_Oferta_Academica_2010_al_2026_SIES_WEB_EE-1.pdf": "Glosario de Oferta Académica 2010-2026",
    "Matricula-Ed-Superior-2026.rar": "Datos Abiertos Mineduc",
    "2027-26-09-24-oferta-definitiva-carreras-p2027.pdf": "DEMRE",
    "PROCESO-DE-ADMISIÓN-2026-POSTULACIÓN-19-01-2026T11-16-18.rar": "DEMRE, portal de bases de datos",
    "ArchivoD_Adm2026REG.csv": "DEMRE, portal de bases de datos",
}
# Lo que el DEMRE exige al citar sus datos abiertos (fila «DEMRE» de docs/fuentes.md).
CITA_DEMRE = "Forma de cita: «Datos abiertos DEMRE 2026»."


def falla(mensaje: str) -> None:
    raise SystemExit(f"exportar_transparencia: {mensaje}")


def leer_json(nombre: str) -> tuple[dict, str]:
    ruta = PROCESADOS / nombre
    if not ruta.exists():
        falla(f"falta {ruta}; corre antes el cargador que lo genera")
    with open(ruta, encoding="utf-8") as f:
        return json.load(f), date.fromtimestamp(ruta.stat().st_mtime).isoformat()


def valor(d: dict, patron: str):
    """Valor de la única clave que cumple el patrón («.» cubre las tildes dañadas de los reportes)."""
    coinciden = [v for k, v in d.items() if re.fullmatch(patron, k)]
    if len(coinciden) != 1:
        falla(f"la clave /{patron}/ aparece {len(coinciden)} veces; se esperaba una")
    return coinciden[0]


def motivo_legible(clave: str) -> str:
    patron = re.escape(clave).replace("\ufffd", ".")
    for m, etiqueta in MOTIVOS.items():
        if re.fullmatch(patron, m):
            return etiqueta
    falla(f"motivo sin etiqueta en MOTIVOS: {clave!r}; agrégalo con su texto original de los cargadores")


def descartes(d: dict) -> list[dict]:
    return [{"etiqueta": motivo_legible(k), "valor": v} for k, v in d.items()]


def conteo(etiqueta: str, v) -> dict:
    return {"etiqueta": etiqueta, "valor": v}


# --- registro_descargas.md ---------------------------------------------------------------

def filas_de_tablas(texto: str) -> dict[str, list[list[str]]]:
    """Filas de cada tabla del registro, por el título «## » que la precede ('' = antes del primero)."""
    secciones: dict[str, list[list[str]]] = {}
    seccion, previa_es_tabla = "", False
    for linea in texto.splitlines():
        if linea.startswith("## "):
            seccion = linea[3:].strip()
        es_tabla = linea.startswith("|")
        if es_tabla and previa_es_tabla and not re.fullmatch(r"[|\s:-]+", linea):
            secciones.setdefault(seccion, []).append([c.strip() for c in linea.strip().strip("|").split("|")])
        previa_es_tabla = es_tabla
    return secciones


def parrafo(texto: str, titulo: str) -> str:
    m = re.search(rf"^## {re.escape(titulo)}\s*\n+(.+?)(?=\n\s*\n|\Z)", texto, re.S | re.M)
    return m.group(1).strip() if m else ""


def terminos_de_uso() -> dict[str, list[dict]]:
    """Columna «Términos de uso» de docs/fuentes.md por fuente, como trozos de texto llano y enlaces."""
    texto = (RAIZ.parent / "docs" / "fuentes.md").read_text(encoding="utf-8")
    salida = {}
    for fila in filas_de_tablas(texto).get("", []):
        if len(fila) != 7:
            continue
        # Se quitan las remisiones internas («ver la fila…», «ver Cambios aplicados…»): no significan nada fuera del repositorio.
        celda = re.sub(r";\s*ver también[^)]*|\s*\(ver «Cambios[^)]*\)", "", fila[6])
        trozos, pos = [], 0
        for m in re.finditer(r"\[([^\]]+)\]\(([^)]+)\)", celda):
            trozos.append({"texto": celda[pos:m.start()]})
            trozos.append({"texto": m.group(1), **({"url": m.group(2)} if m.group(2).startswith("http") else {})})
            pos = m.end()
        trozos.append({"texto": celda[pos:]})
        for t in trozos:
            t["texto"] = t["texto"].replace("**", "").replace("`", "").replace("\\*", "*")
        salida[re.sub(r"[*_]", "", fila[0]) if fila[0].startswith("*") else fila[0]] = [t for t in trozos if t["texto"]]
    return salida


def exportar_registro() -> dict:
    TERMINOS_DE_USO = terminos_de_uso()
    texto = (RAIZ / "registro_descargas.md").read_text(encoding="utf-8")
    tablas = filas_de_tablas(texto)
    fuentes, retiradas = [], []
    for fila in tablas.get("", []):
        if len(fila) != 6:
            falla(f"fila del registro con {len(fila)} columnas: {fila[:1]}")
        archivo, organismo, url_celda, fecha, periodo, obs = fila
        url = re.search(r"https?://[^\s)]+", url_celda)
        elemento = {
            "archivo": re.sub(r"\s*\(eliminado\)", "", archivo.replace("`", "")),
            "organismo": organismo, "fecha_descarga": fecha, "periodo": periodo,
            **({"url": url.group().rstrip(".,")} if url else {}),
        }
        if "eliminado" in archivo:
            retirado = re.search(r"el (\d{4}-\d{2}-\d{2})", obs)
            retiradas.append({**elemento, **({"fecha_retiro": retirado.group(1)} if retirado else {})})
            continue
        # Insumo del tablero de pronóstico, retirado del repositorio (ADR 0028): el sitio no lo usa.
        if "datos/pronosticos" in obs:
            continue
        # Publicación reemplazada por una más nueva del mismo organismo: queda en el registro como historia, pero el
        # tablero muestra solo lo que hoy alimenta el sitio.
        if re.search(r"Reemplazada el \d{4}-\d{2}-\d{2}", obs):
            continue
        if elemento["archivo"] == "db_31_0_text.zip":
            elemento["organismo"] = "O*NET (red de información ocupacional de EE. UU.), del Departamento de Trabajo de EE. UU. (USDOL/ETA)"
        terminos = TERMINOS_DE_USO.get(TERMINOS.get(elemento["archivo"], ""))
        if terminos and elemento["archivo"] == "db_31_0_text.zip":
            terminos = [{**t, "texto": t["texto"].replace("CC BY 4.0", "Creative Commons Atribución 4.0 (CC BY 4.0)", 1)} if i == 0 else t for i, t in enumerate(terminos)]
        if terminos and elemento["archivo"].startswith(("PROCESO-DE-ADMISIÓN", "ArchivoD_")):
            terminos = [*terminos, {"texto": " " + CITA_DEMRE}]
        fuentes.append({**elemento, **({"terminos": terminos} if terminos else {}), **({"alimenta": ALIMENTA[elemento["archivo"]]} if elemento["archivo"] in ALIMENTA else {})})
    pendiente = parrafo(texto, "Pendiente de fuente")
    # Solo las dos primeras oraciones: la tercera es una instrucción interna para el equipo.
    oraciones = re.split(r"(?<=[.])\s+(?=[A-ZÁÉÍÓÚ])", pendiente)
    n2 = re.search(r"El script toma (\w+) códigos únicos", texto)
    oferta_sies = next((f for f in fuentes if f["archivo"].startswith("Oferta_Academica_2026")), None)
    return {
        "fuentes": fuentes,
        "retiradas": retiradas,
        **({"sin_fuente": " ".join(oraciones[:2])} if pendiente else {}),
        **({"n2": {"codigos": n2.group(1), "fecha_descarga": oferta_sies["fecha_descarga"]}} if n2 and oferta_sies else {}),
    }


# --- procesos ----------------------------------------------------------------------------

def exportar_procesos() -> tuple[list[dict], dict]:
    oferta, f_oferta = leer_json("oferta_reporte.json")
    emp, f_emp = leer_json("empleabilidad_reporte.json")
    demre, f_demre = leer_json("demre_reporte.json")
    carga, f_carga = leer_json("carga_reporte.json")
    comp, f_comp = leer_json("comparaciones_empleabilidad.json")
    ro, re_, rd, rc = oferta["resumen"], emp["resumen"], demre["resumen"], carga["resumen"]
    cruce, cruce_d = emp["cruce"], demre["cruce"]
    n_oferta = valor(ro, r"carreras cargadas")
    procesos = [
        {"id": "oferta", "corrida": f_oferta, "uf": oferta["uf"], "conteos": [
            conteo("Filas leídas (una por estudiante)", oferta["filas_leidas"]),
            conteo("Carreras distintas encontradas", oferta["carreras_distintas"]),
            *descartes(oferta["descartadas"]),
            conteo("Carreras cargadas", n_oferta),
            conteo("Con arancel", valor(ro, r"con arancel")),
            conteo("Con arancel pasado de UF a pesos", valor(ro, r"arancel convertido desde UF")),
            conteo("Sin arancel (queda vacío, con su motivo)", valor(ro, r"sin arancel .*")),
            conteo("Sin matrícula de inscripción (queda vacío, con su motivo)", valor(ro, r"sin matr.cula de inscripci.n .*")),
            conteo("Con código DEMRE", valor(ro, r"con c.digo DEMRE")),
        ]},
        {"id": "empleabilidad", "corrida": f_emp, "conteos": [
            conteo("Filas leídas del SIES", emp["filas_leidas"]),
            *descartes(emp["descartadas"]),
            conteo("Filas cargadas", valor(re_, r"filas cargadas")),
            conteo("Con duración real de la carrera", valor(re_, r"con duraci.n real")),
            conteo("Con retención", valor(re_, r"con retenci.n")),
            conteo("Con tramo de ingreso", valor(re_, r"con tramo de ingreso")),
            conteo("De Derecho (período desplazado según el SIES)", valor(re_, r"de Derecho .*")),
            conteo("Carreras de la oferta", cruce["carreras_en_la_oferta"]),
            conteo("Carreras de la oferta con indicadores del SIES", cruce["carreras_de_la_oferta_con_indicadores"]),
            conteo("Filas del SIES que cruzan con la oferta", cruce["filas_sies_que_cruzan"]),
            conteo("Filas del SIES que no cruzan con ninguna carrera de la oferta", cruce["filas_sies_sin_cruce"]),
        ]},
        {"id": "comparaciones", "corrida": f_comp, "conteos": [
            conteo("Carreras genéricas con comparación entre instituciones (al menos una mediana publicada)", sum(any(p["todas"].get("mediana_pct") is not None for p in periodos.values()) for periodos in comp["por_carrera"].values())),
            conteo("Áreas del SIES con promedio de referencia", max((sum(x.get("promedio_pct") is not None for x in a.values()) for a in comp["por_area"].values()), default=0)),
        ]},
        {"id": "demre", "corrida": f_demre, "conteos": [
            conteo("Páginas de tabla del PDF", valor(rd, r"p.ginas de tabla")),
            conteo("Filas leídas", valor(rd, r"filas le.das")),
            conteo("Filas cargadas", valor(rd, r"filas cargadas")),
            *descartes(demre["motivos_de_revision"]),
            conteo("Carreras de la oferta con código DEMRE", cruce_d["carreras_de_la_oferta_con_codigo_demre"]),
            conteo("Con ponderaciones y vacantes", cruce_d["carreras_de_la_oferta_con_ponderaciones_y_vacantes"]),
            conteo("Códigos DEMRE de la oferta que no están en el PDF", cruce_d["codigos_demre_de_la_oferta_que_no_estan_en_el_pdf"]),
            conteo("Filas del PDF que ninguna carrera de la oferta usa", cruce_d["filas_del_pdf_que_ninguna_carrera_de_la_oferta_usa"]),
        ]},
        {"id": "cruce", "corrida": f_carga, "conteos": [
            conteo("Carreras de la oferta (una fila por carrera)", carga["carreras_de_oferta"]),
            conteo("Con indicadores del SIES", valor(rc, r"con indicadores SIES")),
            conteo("Sin cruce con el SIES", valor(rc, r"sin cruce SIES")),
            conteo("Con datos del DEMRE", valor(rc, r"con datos DEMRE")),
            conteo("Sin cruce con el DEMRE", valor(rc, r"sin cruce DEMRE")),
        ]},
    ]
    limites = {
        **vigencia(),
        "carreras_de_oferta": carga["carreras_de_oferta"],
        "sin_cruce_sies": valor(rc, r"sin cruce SIES"),
        "sin_cruce_demre": valor(rc, r"sin cruce DEMRE"),
        "codigos_demre_fuera_del_pdf": cruce_d["codigos_demre_de_la_oferta_que_no_estan_en_el_pdf"],
    }
    return procesos, limites


def vigencia() -> dict:
    """Cuenta del lote 16 (ADR 0041) cuántas variantes no recibieron estudiantes nuevos en 2026.

    El lote es un SQL generado, no versionado: se cuentan los códigos de cada «set ... = valor».
    """
    ruta = PROCESADOS / "lotes" / "16_vigencia.sql"
    if not ruta.exists():
        return {}
    texto = ruta.read_text(encoding="utf-8")
    cuentas = {"true": 0, "false": 0, "null": 0}
    for valor_sql, codigos in re.findall(r"set recibe_estudiantes_nuevos = (true|false|null) where codigo_sies in \(([^)]*)\)", texto):
        cuentas[valor_sql] += len(re.findall(r"'[^']+'", codigos))
    return {"sin_estudiantes_nuevos": {
        "ocultas": cuentas["false"],
        "sin_dato": cuentas["null"],
        "corrida": date.fromtimestamp(ruta.stat().st_mtime).isoformat(),
    }}


# --- verificación y correcciones ---------------------------------------------------------

def leer_csv(ruta: Path) -> list[dict]:
    with open(ruta, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def revision(ruta: Path) -> dict:
    filas = leer_csv(ruta)
    columna = next(c for c in filas[0] if c.startswith("coincide_con_el_pdf"))
    return {
        "filas": len(filas),
        "coinciden": sum(f[columna].strip().lower() == "si" for f in filas),
        "fechas": sorted({f["fecha"] for f in filas}),
    }


def exportar_verificacion() -> dict:
    ver, cor = RAIZ / "verificacion", RAIZ / "correcciones"
    salida = {
        "muestra_demre": revision(ver / "demre_muestra.csv"),
        "revision_humana_demre": revision(ver / "demre_revision_humana_pendiente.csv"),
        "correcciones_con_respaldo": len(leer_csv(cor / "demre_2027.csv")),
        "correcciones_filas_partidas": len(leer_csv(cor / "demre_2027_filas_partidas.csv")),
    }
    m = re.search(r"% de las ([\d.]+) filas procesadas", " ".join((ver / "README.md").read_text(encoding="utf-8").split()))
    if m:
        # El porcentaje se calcula aquí con las filas de la muestra, sin copiar el del README.
        salida["muestra_demre"]["filas_procesadas"] = int(m.group(1).replace(".", ""))
        salida["muestra_demre"]["porcentaje"] = round(100 * salida["muestra_demre"]["filas"] / salida["muestra_demre"]["filas_procesadas"])
    return salida


def main() -> None:
    procesos, limites = exportar_procesos()
    registro = exportar_registro()
    salida = {
        "generado": date.today().isoformat(),
        "fuentes": registro["fuentes"],
        "procesos": procesos,
        "verificacion": {**exportar_verificacion(), **({"n2": registro["n2"]} if "n2" in registro else {})},
        "limites": {
            **limites,
            "retiradas": registro["retiradas"],
            **({"sin_fuente": registro["sin_fuente"]} if "sin_fuente" in registro else {}),
        },
    }
    with open(DESTINO, "w", encoding="utf-8") as f:
        json.dump(salida, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"Transparencia exportada: {len(salida['fuentes'])} fuentes, {len(procesos)} procesos -> {DESTINO}")


if __name__ == "__main__":
    sys.exit(main())
