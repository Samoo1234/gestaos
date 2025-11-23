-- =====================================================
-- Solution: Simplify RLS Policies
-- Remove recursão completamente usando approach mais simples
-- =====================================================

-- =====================================================
-- ORGANIZATION_MEMBERS - Políticas Simplificadas
-- =====================================================

-- Drop todas as policies antigas
DROP POLICY IF EXISTS "Users can view organization members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can add members" ON organization_members;
DROP POLICY IF EXISTS "Users can add members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can update members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can delete members" ON organization_members;

-- Policy 1: Ver membros - usuário vê apenas onde ele é membro
CREATE POLICY "view_own_memberships"
  ON organization_members FOR SELECT
  USING (user_id = auth.uid());

-- Policy 2: Inserir - qualquer usuário autenticado pode se adicionar
-- (necessário para criar primeira org)
CREATE POLICY "insert_own_membership"
  ON organization_members FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Policy 3: Update e Delete - apenas para testes, pode restringir depois
CREATE POLICY "update_own_membership"
  ON organization_members FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "delete_own_membership"
  ON organization_members FOR DELETE
  USING (user_id = auth.uid());

-- =====================================================
-- ORGANIZATIONS - Mantenha simples
-- =====================================================

-- Drop policies antigas
DROP POLICY IF EXISTS "Users can view their organizations" ON organizations;
DROP POLICY IF EXISTS "Owners and admins can update organizations" ON organizations;
DROP POLICY IF EXISTS "Authenticated users can create organizations" ON organizations;

-- Qualquer usuário autenticado pode criar organização
CREATE POLICY "authenticated_can_create_org"
  ON organizations FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Usuário vê organizações onde é membro (via subquery simples)
CREATE POLICY "view_member_organizations"
  ON organizations FOR SELECT
  USING (
    id IN (
      SELECT om.organization_id 
      FROM organization_members om
      WHERE om.user_id = auth.uid()
    )
  );

-- Usuário pode atualizar organizações onde é membro
-- (pode restringir para owner/admin depois)
CREATE POLICY "update_member_organizations"
  ON organizations FOR UPDATE
  USING (
    id IN (
      SELECT om.organization_id 
      FROM organization_members om
      WHERE om.user_id = auth.uid()
    )
  );

-- =====================================================
-- Verificação
-- =====================================================
SELECT 'Policies atualizadas com sucesso!' as status;
