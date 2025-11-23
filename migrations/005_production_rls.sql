-- =====================================================
-- Production RLS Policies (Seguras e Funcionais)
-- =====================================================

-- Drop policies de debug
DROP POLICY IF EXISTS "allow_all_org_members" ON organization_members;
DROP POLICY IF EXISTS "allow_all_organizations" ON organizations;

-- =====================================================
-- ORGANIZATIONS - Políticas Seguras
-- =====================================================

-- Criar organização: qualquer usuário autenticado
CREATE POLICY "create_organization"
  ON organizations FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Ver organizações: apenas onde é membro
CREATE POLICY "select_member_organizations"
  ON organizations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM organization_members
      WHERE organization_members.organization_id = organizations.id
      AND organization_members.user_id = auth.uid()
    )
  );

-- Atualizar: apenas owners/admins
CREATE POLICY "update_organization"
  ON organizations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM organization_members
      WHERE organization_members.organization_id = organizations.id
      AND organization_members.user_id = auth.uid()
      AND organization_members.role IN ('owner', 'admin')
    )
  );

-- =====================================================
-- ORGANIZATION_MEMBERS - Políticas Seguras
-- =====================================================

-- Inserir: qualquer usuário pode se adicionar OU owners/admins podem adicionar outros
CREATE POLICY "insert_member"
  ON organization_members FOR INSERT
  TO authenticated
  WITH CHECK (
    -- Usuário pode se adicionar
    user_id = auth.uid()
    OR
    -- OU é owner/admin da org (para adicionar outros)
    EXISTS (
      SELECT 1 FROM organization_members om
      WHERE om.organization_id = organization_members.organization_id
      AND om.user_id = auth.uid()
      AND om.role IN ('owner', 'admin')
    )
  );

-- Ver: membros da mesma org
CREATE POLICY "select_members"
  ON organization_members FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM organization_members om
      WHERE om.organization_id = organization_members.organization_id
      AND om.user_id = auth.uid()
    )
  );

-- Atualizar: apenas owners/admins
CREATE POLICY "update_member"
  ON organization_members FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM organization_members om
      WHERE om.organization_id = organization_members.organization_id
      AND om.user_id = auth.uid()
      AND om.role IN ('owner', 'admin')
    )
  );

-- Deletar: apenas owners/admins
CREATE POLICY "delete_member"
  ON organization_members FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM organization_members om
      WHERE om.organization_id = organization_members.organization_id
      AND om.user_id = auth.uid()
      AND om.role IN ('owner', 'admin')
    )
  );

-- =====================================================
-- Verificação
-- =====================================================
SELECT 'Policies de produção aplicadas com sucesso!' as status;
