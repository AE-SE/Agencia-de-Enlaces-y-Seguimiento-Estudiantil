"""Copia semanal de la base de producción, fuera del repositorio (Entregable II, 13.17).

Uso:  python scripts/copia_base.py                       (copia a ~/copias-agencia)
      python scripts/copia_base.py --destino D:/copias   (otra carpeta, nunca dentro del repo)

Por qué existe: el plan gratuito de Supabase no tiene copias automáticas. El 9-dic-2026 la
jefatura decidió una copia manual semanal, guardada fuera del repositorio público y
conservando las cuatro más recientes, hasta pasar al plan de pago. La restauración de prueba
del 12-dic mostró que los datos del DEMRE no se pueden rehacer solo desde los archivos
públicos (docs/datos/restauracion-prueba-2026-12-12.md): esta copia es la que los protege.

Necesita:
- psql, para contar las variantes antes de copiar (una base vacía no se copia).
- SUPABASE_DB_URL en el entorno o en .env.local: la cadena «Session pooler» del botón
  Connect de Supabase, con la contraseña. El script nunca la imprime.
- pg_dump y pg_restore de PostgreSQL 17 o más nuevo (un pg_dump más antiguo que el
  servidor se niega a copiar). Se buscan en el PATH o se indican con --bin.

Qué copia: solo el esquema `public`, que es donde están todas las tablas del proyecto
(datos oficiales y alertas de crisis). Los esquemas que administra Supabase (auth, storage,
realtime) no tienen datos del proyecto (no hay cuentas) y chocarían al restaurar.

Restaurar una copia (nunca sobre la base del sitio sin decisión de la jefatura):
      psql --dbname <cadena de la base destino> -f scripts/antes_de_restaurar_copia.sql
      pg_restore --dbname <cadena de la base destino> --no-owner base-AAAA-MM-DD_HHMMSS.dump
El primer paso no es opcional: sin él, anon queda con todos los permisos sobre todas las
tablas (ver ese archivo). En un PostgreSQL común, antes de los dos aplicar
supabase/tests/_simular_supabase.sql. El aviso «schema "public" already exists» es esperable.
Ensayado el 12-dic-2026: 2 s, 11.364 variantes, y permisos, RLS y políticas iguales al original.
"""
import argparse
import hashlib
import os
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote, urlsplit, urlunsplit

RAIZ = Path(__file__).resolve().parent.parent
PREFIJO = "base-"
EXTENSION = ".dump"


def leer_env_local(ruta: Path) -> dict:
    """Lee KEY=VALOR de un archivo .env, sin comentarios ni comillas."""
    valores = {}
    if not ruta.exists():
        return valores
    # utf-8-sig: en Windows el Bloc de notas puede guardar el archivo con BOM.
    for linea in ruta.read_text(encoding="utf-8-sig").splitlines():
        linea = linea.strip()
        if not linea or linea.startswith("#") or "=" not in linea:
            continue
        clave, valor = linea.split("=", 1)
        valores[clave.strip()] = valor.strip().strip('"').strip("'")
    return valores


def dentro_del_repo(destino: Path, raiz: Path = RAIZ) -> bool:
    # El repositorio es público: una copia dentro de él podría terminar en un commit.
    try:
        destino.resolve().relative_to(raiz.resolve())
        return True
    except ValueError:
        return False


def sobrantes(nombres: list, conservar: int) -> list:
    """Copias que sobran: todas menos las `conservar` más recientes.

    El nombre lleva la fecha y hora en UTC (base-AAAA-MM-DD_HHMMSS.dump), así que el orden
    alfabético es el orden en el tiempo, también cuando cambia la hora de Chile."""
    copias = sorted(n for n in nombres if n.startswith(PREFIJO) and n.endswith(EXTENSION))
    return copias[:-conservar] if conservar > 0 else copias


def separar_clave(url: str) -> tuple:
    """Quita la contraseña de la cadena: viaja aparte en PGPASSWORD, no en la línea de comandos,
    donde otros procesos del equipo la podrían ver."""
    try:
        partes = urlsplit(url)
    except ValueError:
        # urlsplit lee «:[clave]@» como una dirección IPv6 y falla. Pasa cuando quedan los
        # corchetes de [YOUR-PASSWORD] (ocurrió en la primera copia). «from None» evita que el
        # error original, que podría traer parte de la cadena, llegue a la pantalla.
        raise ValueError("SUPABASE_DB_URL no se pudo leer. Si la contraseña quedó entre "
                         "corchetes, como en [YOUR-PASSWORD], quítalos.") from None
    if partes.password is None:
        return url, ""
    usuario = partes.netloc.rsplit("@", 1)[0].split(":", 1)[0]
    servidor = partes.netloc.rsplit("@", 1)[1]
    return urlunsplit(partes._replace(netloc=f"{usuario}@{servidor}")), unquote(partes.password)


def ocultar(texto: str, url: str, clave: str = "") -> str:
    # libpq no muestra la contraseña en sus errores, pero por si acaso no se imprime ni la
    # cadena ni la contraseña, en crudo ni codificada.
    for secreto in {url, clave, urlsplit(url).password or ""} - {""}:
        texto = texto.replace(secreto, "[oculto]")
    return texto


def huella_de(ruta: Path) -> str:
    h = hashlib.sha256()
    with open(ruta, "rb") as f:
        for bloque in iter(lambda: f.read(1 << 20), b""):
            h.update(bloque)
    return h.hexdigest()


def buscar_bin(nombre: str, carpeta: str | None) -> str:
    if carpeta:
        candidato = Path(carpeta) / (nombre + (".exe" if os.name == "nt" else ""))
        if candidato.exists():
            return str(candidato)
        sys.exit(f"Error: no está {candidato}")
    encontrado = shutil.which(nombre)
    if not encontrado:
        sys.exit(f"Error: no encuentro {nombre}. Agrégalo al PATH o usa --bin <carpeta de PostgreSQL>/bin")
    return encontrado


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--destino", default=str(Path.home() / "copias-agencia"))
    ap.add_argument("--conservar", type=int, default=4)
    ap.add_argument("--bin", help="Carpeta con pg_dump y pg_restore")
    a = ap.parse_args(argv)

    url = os.environ.get("SUPABASE_DB_URL") or leer_env_local(RAIZ / ".env.local").get("SUPABASE_DB_URL", "")
    if not url:
        sys.exit("Error: falta SUPABASE_DB_URL en el entorno o en .env.local (Supabase, botón Connect, «Session pooler»).")
    destino = Path(a.destino)
    if dentro_del_repo(destino):
        sys.exit(f"Error: {destino} está dentro del repositorio, que es público. Elige una carpeta fuera.")
    if a.conservar < 1:
        sys.exit("Error: --conservar debe ser 1 o más.")
    pg_dump, pg_restore = buscar_bin("pg_dump", a.bin), buscar_bin("pg_restore", a.bin)
    psql = buscar_bin("psql", a.bin)
    destino.mkdir(parents=True, exist_ok=True)
    # Restos de una copia interrumpida (Ctrl+C): nunca se dieron por buenos.
    for resto in destino.glob(f"{PREFIJO}*{EXTENSION}.parcial"):
        resto.unlink()

    try:
        sin_clave, clave = separar_clave(url)
    except ValueError as e:
        sys.exit(f"Error: {e}")
    entorno = {**os.environ, "PGPASSWORD": clave} if clave else dict(os.environ)
    inicio = datetime.now()

    # Una base vacía o equivocada también produce un archivo válido; como la retención borra
    # las copias viejas, unas cuantas copias malas seguidas harían desaparecer las buenas.
    conteo = subprocess.run([psql, "--dbname", sin_clave, "-tAc", "select count(*) from programa_variante"],
                            capture_output=True, text=True, encoding="utf-8", errors="replace", env=entorno)
    if conteo.returncode != 0:
        sys.exit("Error al conectar (no se guardó nada):\n" + ocultar(conteo.stderr, url, clave).strip())
    variantes = int(conteo.stdout.strip() or 0)
    if variantes == 0:
        sys.exit("Error: la base no tiene variantes; no se copia para no reemplazar copias buenas.")

    nombre = f"{PREFIJO}{datetime.now(timezone.utc):%Y-%m-%d_%H%M%S}{EXTENSION}"
    final = destino / nombre
    parcial = destino / (nombre + ".parcial")
    r = subprocess.run(
        # Sin --no-privileges: los grant y revoke de las migraciones son parte de la seguridad
        # (quién puede leer qué tabla) y se tienen que restaurar con los datos.
        [pg_dump, "--format=custom", "--schema=public", "--no-owner",
         "--file", str(parcial), "--dbname", sin_clave],
        capture_output=True, text=True, encoding="utf-8", errors="replace", env=entorno)
    if r.returncode != 0:
        parcial.unlink(missing_ok=True)
        sys.exit("Error de pg_dump (no se guardó nada):\n" + ocultar(r.stderr, url, clave).strip())

    # Comprobar que el archivo se puede leer antes de darlo por bueno.
    lista = subprocess.run([pg_restore, "--list", str(parcial)], capture_output=True, text=True,
                           encoding="utf-8", errors="replace")
    tablas = sum(1 for linea in lista.stdout.splitlines() if " TABLE DATA " in linea)
    if lista.returncode != 0 or tablas == 0:
        parcial.unlink(missing_ok=True)
        sys.exit("Error: la copia no se pudo leer con pg_restore o no trae tablas; no se guardó.")
    parcial.rename(final)
    huella = huella_de(final)
    (destino / (nombre + ".sha256")).write_text(f"{huella}  {nombre}\n# {variantes} variantes\n", encoding="utf-8")

    borradas = sobrantes([p.name for p in destino.iterdir()], a.conservar)
    for n in borradas:
        (destino / n).unlink()
        (destino / (n + ".sha256")).unlink(missing_ok=True)

    segundos = (datetime.now() - inicio).total_seconds()
    print(f"Copia: {final}")
    print(f"  {final.stat().st_size:,} bytes, {tablas} tablas, {variantes:,} variantes, {segundos:.0f} s".replace(",", "."))
    print(f"  SHA-256 {huella}")
    print(f"  Se conservan las {a.conservar} más recientes; borradas: {', '.join(borradas) or 'ninguna'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
