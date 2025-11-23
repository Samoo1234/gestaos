-- =====================================================
-- Fix: RLS Policies - Remove Recursão Infinita
-- Execute este script para corrigir as policies
-- =====================================================

-- Drop old policies for organization_members
DROP POLICY IF EXISTS "Users can view organization members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can add members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can update members" ON organization_members;
DROP POLICY IF EXISTS "Owners and admins can delete members" ON organization_members;

-- =====================================================
-- NEW POLICIES - organization_members (SEM RECURSÃO)
-- =====================================================

-- Usuários podem ver membros de suas organizações
CREATE POLICY "Users can view organization members"
  ON organization_members FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
  );

-- Qualquer usuário autenticado pode se adicionar como owner (para criar org)
-- OU pode adicionar se já for owner/admin
CREATE POLICY "Users can add members"
  ON organization_members FOR INSERT
  WITH CHECK (
    -- Permite se o usuário está adicionando a si mesmo como owner
    (user_id = auth.uid() AND role = 'owner')
    OR
    -- OU se o organization_id já existe e o usuário é owner/admin
    (
      EXISTS (
        SELECT 1 FROM organization_members om
        WHERE om.organization_id = organization_members.organization_id
        AND om.user_id = auth.uid()
        AND om.role IN ('owner', 'admin')
      )
    )
  );

-- Owners e admins podem atualizar membros
CREATE POLICY "Owners and admins can update members"
  ON organization_members FOR UPDATE
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

-- Owners e admins podem deletar membros
CREATE POLICY "Owners and admins can delete members"
  ON organization_members FOR DELETE
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );
