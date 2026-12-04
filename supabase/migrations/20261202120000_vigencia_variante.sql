-- Guarda si cada variante recibió estudiantes nuevos en la matrícula 2026 de Mineduc (ADR 0041).
--
-- Por qué: Mineduc marca 2.722 de 11.364 variantes como «vigente sin alumnos nuevos»: siguen en ellas
-- quienes ya las cursaban, pero no se puede postular. El sitio las mostraba como postulables.
-- La columna queda nula hasta cargar el lote 16 (nula = no se sabe) y las búsquedas ocultan solo las
-- que valen `false`; la ficha sigue abriendo para no romper metas ni enlaces guardados.
--
-- La vista variante_busqueda expande `v.*` al crearse, así que no ve la columna nueva. Además
-- `create or replace view` no deja insertar una columna en medio: se borra y se crea de nuevo, con la
-- misma definición de 20261120210000 y los mismos permisos de 20261120200000 (solo lectura).

alter table programa_variante add column recibe_estudiantes_nuevos boolean;

comment on column programa_variante.recibe_estudiantes_nuevos is
  'true si Mineduc la marca «vigente con alumnos nuevos» en la matrícula 2026; false si «vigente sin alumnos nuevos»; nula si no se sabe (ADR 0041).';

drop view public.variante_busqueda;

create view public.variante_busqueda
with (security_invoker = true) as
select
  v.*,
  trim(regexp_replace(
    lower(regexp_replace(
      normalize(concat_ws(' ', p.nombre_normalizado, i.nombre, v.sede, v.comuna), NFD),
      '[̀-ͯ]', '', 'g'
    )),
    '[^a-z0-9]+', ' ', 'g'
  )) as texto_busqueda,
  p.nombre_normalizado as orden_carrera,
  trim(regexp_replace(
    lower(regexp_replace(normalize(i.nombre, NFD), '[̀-ͯ]', '', 'g')),
    '[^a-z0-9]+', ' ', 'g'
  )) as orden_institucion,
  char_length(i.nombre) as largo_institucion
from public.programa_variante v
join public.programa p on p.id = v.programa_id
join public.institucion i on i.id = p.institucion_id;

comment on view public.variante_busqueda is
  'Variantes de carrera con texto normalizado (carrera, institución, sede, comuna) y columnas de orden. Solo lectura, para el buscador público.';

revoke all on public.variante_busqueda from anon, authenticated;
grant select on public.variante_busqueda to anon, authenticated;
