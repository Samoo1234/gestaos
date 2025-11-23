-- =====================================================
-- FIX: Garantir que policies permitem SELECT
-- =====================================================

-- Drop policies existentes
DROP POLICY IF EXISTS "allow_all_organizations" ON organizations;
DROP POLICY IF EXISTS "allow_all_org_members" ON organization_members;
DROP POLICY IF EXISTS "create_organization" ON organizations;
DROP POLICY IF EXISTS "select_member_organizations" ON organizations;
DROP POLICY IF EXISTS "update_organization" ON organizations;
DROP POLICY IF EXISTS "insert_member" ON organization_members;
DROP POLICY IF EXISTS "select_members" ON organization_members;
DROP POLICY IF EXISTS "update_member" ON organization_members;
DROP POLICY IF EXISTS "delete_member" ON organization_members;

-- =====================================================
-- SIMPLE FIX: Policies que definitivamente funcionam
-- =====================================================

-- ORGANIZATIONS: Todos autenticados podem ver/criar/editar
CREATE POLICY "org_all_authenticated"
  ON organizations
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ORGANIZATION_MEMBERS: Todos autenticados podem ver/criar/editar
CREATE POLICY "org_members_all_authenticated"
  ON organization_members
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- =====================================================
-- Verificação
-- =====================================================
SELECT 'Policies ultra-simples aplicadas - TODAS operações permitidas' as status;

-- Teste: Este SELECT deve funcionar para qualquer usuário autenticado
SELECT COUNT(*) as total_orgs FROM organizations;
SELECT COUNT(*) as total_members FROM organization_members;
