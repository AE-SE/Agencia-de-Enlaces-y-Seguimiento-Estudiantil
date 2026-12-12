-- Correr en la base destino ANTES de `pg_restore` de una copia de scripts/copia_base.py.
--
-- Por qué: Supabase (y supabase/tests/_simular_supabase.sql) da todo a anon y authenticated
-- en cada tabla, secuencia y función nueva del esquema public. pg_restore crea los objetos y
-- después aplica los permisos de la copia, pero no quita lo que esos permisos por defecto ya
-- dieron: sin este paso, anon queda con todo sobre todas las tablas, también alerta_crisis,
-- y se pierde la capa de permisos de la migración 20261104010000 (RLS sigue activo).
-- Es el mismo paso 3 de esa migración. Probado el 12-dic-2026: con él, permisos, permisos
-- por defecto, RLS y políticas quedan iguales a los de la base original.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated, public;
