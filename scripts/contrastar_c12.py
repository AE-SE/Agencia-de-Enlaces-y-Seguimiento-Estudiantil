"""Repite los contrastes acotados de C12 sobre capturas y archivos oficiales locales.

Ejecutar desde la raíz del repositorio. Las correspondencias heredadas del 1-dic
se conservan en el CSV: no constituye un emparejamiento nuevo ni revisión humana.
"""
import argparse
import csv
import re
import sys
from decimal import Decimal
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'datos'))
from cargar_empleabilidad import leer_hoja

def contrastar_sies(root, archivo):
    filas=leer_hoja(str(archivo),'Carreras e IES (2025-2026)')
    visibles=list(csv.DictReader((root/'indicadores.csv').open()))
    correspondencias=list(csv.DictReader((root/'correspondencias-sies.csv').open()))
    controles=[]
    for mapa in correspondencias:
     codigo=mapa['variante'];fila=filas[int(mapa['fila_sies'])-1]
     inst=re.match(r'I(\d+)',codigo).group(1)
     assert str(fila[0]) == ('430' if codigo in ['I100S9C366J1V1','I100S41C364J1V1'] else inst),(codigo,fila[0])
     bloques={r['indicador']:r for r in visibles if r['variante']==codigo}
     for titulo,col,tipo in [('Empleabilidad al 1.er año',10,'porcentaje'),('Retención de primer año',8,'porcentaje'),('Continuidad de estudios',7,'porcentaje'),('Duración de la carrera: plan y realidad',9,'duracion'),('Ingreso al 4.º año',12,'tramo')]:
      b=bloques[titulo];texto=b['texto_observado'];valor=fila[col];numero=None
      if isinstance(valor,Decimal):
       if tipo=='porcentaje':
        m=re.search(r'([\d.,]+)\s*%',texto[len(titulo):]);numero=Decimal(m.group(1).replace('.','').replace(',','.')) if m else None
        esperado=valor*100; tolerancia=Decimal('0.0051')
       else:
        m=re.findall(r'([\d.,]+)\s+semestres',texto[len(titulo):]);numero=Decimal(m[1].replace(',','.')) if len(m)>1 else None
        esperado=valor;tolerancia=Decimal('0.0551')
       coincide=numero is not None and abs(numero-esperado)<=tolerancia
      elif tipo=='tramo' and str(valor).casefold()!='s/i':
       coincide=str(valor) in texto;numero=str(valor) if coincide else None;esperado=valor
      else:
       coincide=b['sin_dato']=='True' if tipo!='duracion' else 'Mi Futuro no publica cuánto tardan' in texto
       esperado='Sin cifra';numero='Sin cifra' if coincide else None
      controles.append({'variante':codigo,'fila_sies':mapa['fila_sies'],'institucion_sies':str(fila[0]),'carrera_generica_sies':fila[5],'indicador':titulo,'valor_original':str(valor),'valor_esperado_sin_redondear':str(esperado),'observado':str(numero),'coincide_presentacion':coincide})
    with (root/'contraste-sies.csv').open('w',newline='') as f:
     w=csv.DictWriter(f,fieldnames=list(controles[0]),lineterminator='\n');w.writeheader();w.writerows(controles)
    print('Controles:',len(controles),'coinciden:',sum(r['coincide_presentacion'] for r in controles))
    for r in controles:
     if not r['coincide_presentacion']:print(r)

    assert len(controles) == 90 and all(r['coincide_presentacion'] for r in controles), "Hay diferencias: revisar contraste-sies.csv"


def contrastar_oferta(root, archivo):
    original=leer_hoja(str(archivo),'in')
    por_codigo={}
    for n,fila in enumerate(original[1:],2):
     if len(fila)>67: por_codigo.setdefault(str(fila[1]),[]).append((n,fila))
    visibles=list(csv.DictReader((root/'indicadores.csv').open()));codigos=list(dict.fromkeys(r['variante'] for r in visibles));salida=[]
    for codigo in codigos:
     opciones=por_codigo[codigo];assert len(set(tuple(f[i] for i in [26,64,67]) for _,f in opciones))==1
     numero,fila=opciones[0];bloques={r['indicador']:r for r in visibles if r['variante']==codigo}
     for titulo,col in [('Duración de la carrera: plan y realidad',26),('Costo del arancel anual',67),('Costo de matrícula',64),('Costo del primer año',None)]:
      texto=bloques[titulo]['texto_observado'][len(titulo):];valor=fila[col] if col is not None else (fila[64]+fila[67] if fila[64] and fila[67] else Decimal(0))
      if valor==0:
       observado='Sin cifra' if bloques[titulo]['sin_dato']=='True' else 'Cifra publicada';esperado='Sin cifra';coincide=observado==esperado
      else:
       m=re.search(r'(\d+(?:,\d+)?)\s+semestres',texto) if col==26 else re.search(r'\$([\d.]+)',texto)
       observado=Decimal(m.group(1).replace('.','').replace(',','.')) if m else None;esperado=valor;coincide=observado==esperado
      salida.append({'variante':codigo,'fila_oferta':numero,'indicador':titulo,'valor_original':str(valor),'esperado':str(esperado),'observado':str(observado),'coincide_presentacion':coincide,'vigencia_oferta':fila[68]})
    with (root/'contraste-oferta.csv').open('w',newline='') as f:
     w=csv.DictWriter(f,fieldnames=list(salida[0]),lineterminator='\n');w.writeheader();w.writerows(salida)
    print('Controles:',len(salida),'coinciden:',sum(r['coincide_presentacion'] for r in salida))
    for r in salida:
     if not r['coincide_presentacion']:print(r)

    assert len(salida) == 120 and all(r['coincide_presentacion'] for r in salida), "Hay diferencias: revisar contraste-oferta.csv"


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--evidencia', type=Path, required=True)
    parser.add_argument('--sies', type=Path, required=True)
    parser.add_argument('--oferta', type=Path, required=True)
    args = parser.parse_args()
    contrastar_sies(args.evidencia, args.sies)
    contrastar_oferta(args.evidencia, args.oferta)
