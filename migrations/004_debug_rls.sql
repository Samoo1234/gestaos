-- =====================================================
-- TEMPORARY: Disable RLS for Testing
-- Use apenas para DEBUG - não use em produção!
-- =====================================================

-- OPÇÃO 1: Desabilitar RLS temporariamente (APENAS PARA TESTES)
-- Descomente as linhas abaixo para testar sem RLS

-- ALTER TABLE organizations DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE organization_members DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE customers DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE service_orders DISABLE ROW LEVEL SECURITY;

-- =====================================================
-- OPÇÃO 2: Policies SUPER permissivas (recomendado para debug)
-- =====================================================

-- Drop todas as policies
DROP POLICY IF EXISTS "view_own_memberships" ON organization_members;
DROP POLICY IF EXISTS "insert_own_membership" ON organization_members;
DROP POLICY IF EXISTS "update_own_membership" ON organization_members;
DROP POLICY IF EXISTS "delete_own_membership" ON organization_members;
DROP POLICY IF EXISTS "authenticated_can_create_org" ON organizations;
DROP POLICY IF EXISTS "view_member_organizations" ON organizations;
DROP POLICY IF EXISTS "update_member_organizations" ON organizations;

-- Policies SUPER permissivas para organization_members
CREATE POLICY "allow_all_org_members"
  ON organization_members
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Policies SUPER permissivas para organizations  
CREATE POLICY "allow_all_organizations"
  ON organizations
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- =====================================================
-- Verificação
-- =====================================================
SELECT 'RLS ainda está ATIVO mas com policies permissivas para debug' as status;

-- Para ver se funcionou, teste estas queries:
-- SELECT * FROM organizations;
-- SELECT * FROM organization_members;
