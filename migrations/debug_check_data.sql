-- =====================================================
-- Debug: Verificar dados criados
-- Execute este script para ver o que está no banco
-- =====================================================

-- Ver todas as organizações (como admin)
SELECT 
    'ORGANIZATIONS' as tabela,
    id,
    name,
    slug,
    business_type,
    created_at
FROM organizations
ORDER BY created_at DESC;

-- Ver todos os membros (como admin)
SELECT 
    'ORGANIZATION_MEMBERS' as tabela,
    om.id,
    om.organization_id,
    om.user_id,
    om.role,
    o.name as org_name,
    om.created_at
FROM organization_members om
LEFT JOIN organizations o ON o.id = om.organization_id
ORDER BY om.created_at DESC;

-- Ver quantos registros temos
SELECT 
    'TOTAIS' as info,
    (SELECT COUNT(*) FROM organizations) as total_orgs,
    (SELECT COUNT(*) FROM organization_members) as total_members;

-- Verificar se as policies estão ativas
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd
FROM pg_policies
WHERE tablename IN ('organizations', 'organization_members')
ORDER BY tablename, policyname;
