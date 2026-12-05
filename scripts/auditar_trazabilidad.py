"""Revisa trazabilidad visible de la muestra C12; no certifica exactitud oficial."""
import argparse
import csv
import hashlib
import json
import re
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen
from zoneinfo import ZoneInfo


class Ficha(HTMLParser):
    def __init__(self):
        super().__init__()
        self.bloques = []
        self.actual = None
        self.titulo = False
        self.omitir = False

    def handle_starttag(self, etiqueta, atributos):
        atributos = dict(atributos)
        if etiqueta in ('script', 'style'):
            self.omitir = True
        if etiqueta == 'article':
            self.actual = {'titulo': '', 'texto': '', 'enlaces': [], 'sin_dato': atributos.get('data-sin-dato') == 'true'}
        if self.actual is not None:
            self.actual['texto'] += ' '
            if etiqueta == 'h3':
                self.titulo = True
            if etiqueta == 'a' and atributos.get('href'):
                self.actual['enlaces'].append(atributos['href'])

    def handle_data(self, texto):
        if self.actual is not None and not self.omitir:
            self.actual['texto'] += texto
            if self.titulo:
                self.actual['titulo'] += texto

    def handle_endtag(self, etiqueta):
        if etiqueta in ('script', 'style'):
            self.omitir = False
        if etiqueta == 'h3':
            self.titulo = False
        if self.actual is not None:
            self.actual['texto'] += ' '
            if etiqueta == 'article':
                self.actual['texto'] = ' '.join(self.actual['texto'].split())
                self.actual['titulo'] = ' '.join(self.actual['titulo'].split())
                self.bloques.append(self.actual)
                self.actual = None


def controles(bloque):
    texto = bloque['texto'].casefold()
    oficiales = [u for u in bloque['enlaces'] if any(urlparse(u).hostname == d or (urlparse(u).hostname or '').endswith('.' + d) for d in ('mifuturo.cl', 'mineduc.cl', 'demre.cl', 'cnachile.cl'))]
    return {
        'fuente_oficial_enlazada': bool(oficiales),
        'periodo_visible': 'período:' in texto,
        'fecha_visible': bool(re.search(r'(consultad[ao]|descargad[ao]).{0,12}\d{1,2} de \w+ de \d{4}', texto)),
        'nivel_sies_explicado': 'no distingue sede ni jornada' in texto,
        'elaboracion_propia': 'elaboración propia' in texto,
        'motivo_sin_dato': bloque['sin_dato'] and 'sin datos suficientes' in texto and len(texto) > len(bloque['titulo']) + len('sin datos suficientes') + 10,
        'fuentes': ' | '.join(oficiales),
    }


def revisar(url, originales, sin_red=False):
    fecha = datetime.now(ZoneInfo('America/Santiago')).isoformat(timespec='seconds')
    try:
        codigo = re.search(r'(I\d+S\d+C\d+J\d+V\d+)$', url, re.I).group(1).upper()
        if sin_red:
            contenido = (originales / (codigo + '.html')).read_bytes()
            estado = 200
        else:
            with urlopen(url, timeout=45) as respuesta:
                contenido = respuesta.read()
                estado = respuesta.status
            (originales / (codigo + '.html')).write_bytes(contenido)
        ficha = Ficha()
        ficha.feed(contenido.decode('utf-8'))
        if not ficha.bloques:
            raise ValueError('La respuesta no contiene bloques de indicadores')
        filas = []
        for bloque in ficha.bloques:
            filas.append({'variante': codigo, 'url': url, ('fecha_reprocesamiento' if sin_red else 'fecha_consulta'): fecha, 'http': '' if sin_red else estado, 'sha256_html': hashlib.sha256(contenido).hexdigest(), 'indicador': bloque['titulo'], 'sin_dato': bloque['sin_dato'], **controles(bloque), 'texto_observado': bloque['texto']})
        return {'url': url, 'filas': filas}
    except Exception as error:
        return {'url': url, 'error': str(error), 'fecha_consulta': fecha}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--muestra', type=Path, default=Path('docs/datos/verificacion-de-fichas.md'))
    parser.add_argument('--salida', type=Path, required=True)
    parser.add_argument('--originales', type=Path, required=True)
    parser.add_argument('--sin-red', action='store_true', help='Reprocesa las capturas locales; no vuelve a consultar las páginas.')
    args = parser.parse_args()
    urls = list(dict.fromkeys(re.findall(r'https://agencia-de-enlace\.rafajaqued\.workers\.dev/carreras/[^)\s]+', args.muestra.read_text())))
    if len(urls) != 30:
        raise ValueError(f'Se esperaban 30 fichas de C12, hay {len(urls)}')
    args.originales.mkdir(parents=True, exist_ok=True)
    args.salida.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=2) as pool:
        resultados = list(pool.map(lambda u: revisar(u, args.originales, args.sin_red), urls))
    filas = [fila for resultado in resultados for fila in resultado.get('filas', [])]
    errores = [r for r in resultados if 'error' in r]
    if filas:
        with (args.salida / 'indicadores.csv').open('w', newline='') as archivo:
            escritor = csv.DictWriter(archivo, fieldnames=list(filas[0]), lineterminator='\n')
            escritor.writeheader()
            escritor.writerows(filas)
    resumen = {'fecha_ejecucion': datetime.now(ZoneInfo('America/Santiago')).isoformat(timespec='seconds'), 'muestra': str(args.muestra), 'modo': 'capturas_locales' if args.sin_red else 'consulta_directa', 'fichas_solicitadas': len(urls), 'fichas_leidas': len(resultados) - len(errores), 'bloques': len(filas), 'errores': errores, 'limite': 'Presencia de contexto y enlaces; no contrasta exactitud ni contenido de las fuentes oficiales.'}
    (args.salida / 'resumen.json').write_text(json.dumps(resumen, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(resumen, ensure_ascii=False))
    if errores:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
