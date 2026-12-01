-- ============================================================================
-- InstituteOS — Minimal PostgreSQL Privileges Fix for `service_role`
-- ============================================================================
-- Purpose:
--   Restores schema, table, sequence, and function privileges required by the
--   server-side Supabase `service_role` client (PostgREST) on existing and
--   future `public` schema objects.
--
-- Safety Guarantees:
--   - Does NOT modify table structures, columns, or data.
--   - Does NOT disable Row-Level Security (RLS) or alter/drop any RLS policy.
--   - Does NOT grant any permissions to `anon` or `authenticated`.
--   - Intended for manual review and execution in Supabase SQL Editor.
-- ============================================================================

BEGIN;

-- 1. Schema usage for PostgREST resolution
GRANT USAGE ON SCHEMA public TO service_role;

-- 2. Minimal CRUD table privileges on all existing public tables
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO service_role;

-- 3. Sequence privileges on all existing public sequences
GRANT USAGE, SELECT, UPDATE ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- 4. Execute privileges on existing public helper & diagnostic functions
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO service_role;
GRANT EXECUTE ON FUNCTION public.is_org_member(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.has_org_role(uuid, text[]) TO service_role;
GRANT EXECUTE ON FUNCTION public.is_linked_parent(uuid, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.is_student_self(uuid, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.storage_path_org_id(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_schema_diagnostics() TO service_role;

-- 5. Default privileges for future tables, sequences, and functions created in `public`
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT EXECUTE ON FUNCTIONS TO service_role;

COMMIT;

-- ============================================================================
-- Read-only verification (safe to inspect output in SQL Editor)
-- ============================================================================
SELECT
  has_schema_privilege('service_role', 'public', 'USAGE') AS service_role_schema_usage,
  has_table_privilege('service_role', 'public.platform_admins', 'SELECT, INSERT') AS service_role_platform_admins,
  has_table_privilege('service_role', 'public.platform_settings', 'SELECT, INSERT, UPDATE') AS service_role_platform_settings,
  has_table_privilege('service_role', 'public.organizations', 'SELECT, INSERT, UPDATE') AS service_role_organizations,
  has_table_privilege('anon', 'public.platform_admins', 'SELECT') AS anon_platform_admins_select;
