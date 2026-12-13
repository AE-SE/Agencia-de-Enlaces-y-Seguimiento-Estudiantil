-- Acreditación «en proceso»: la institución pidió renovarla antes de que venciera y la CNA aún no decide.
-- La Ley 20.129 (artículo 16 bis) la mantiene vigente hasta la nueva decisión, y la CNA la publica como
-- «ACREDITADA (EN PROCESO)», sin años ni fechas. Por eso una fila en proceso es acreditada y puede no
-- traer años. Sin esta columna, una fecha de término ya pasada se leía como acreditación terminada
-- (21 instituciones al 12-dic-2026, entre ellas la Universidad San Sebastián y la Universidad Mayor).

alter table acreditacion_institucion
  add column en_proceso boolean not null default false;

-- Antes: acreditada si y solo si trae años. Ahora una acreditada en proceso puede no traerlos.
alter table acreditacion_institucion drop constraint acreditacion_institucion_check1;
alter table acreditacion_institucion
  add constraint acreditacion_institucion_anios_segun_estado
  check (case when estado = 'acreditada' then en_proceso or anios is not null else anios is null end),
  add constraint acreditacion_institucion_en_proceso_acreditada
  check (not en_proceso or estado = 'acreditada');
