-- =====================================================
-- Migration: Add Multi-Tenant Support
-- Description: Migrate existing data to multi-tenant structure
-- Date: 2025-11-23
-- =====================================================

-- Step 1: Create a default organization for existing data
INSERT INTO organizations (id, name, slug, business_type, active)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Minha Empresa',
  'minha-empresa',
  'geral',
  true
);

-- Step 2: Get the first user (owner of the default organization)
-- This assumes there's at least one user in auth.users
DO $$
DECLARE
  first_user_id uuid;
BEGIN
  SELECT id INTO first_user_id
  FROM auth.users
  ORDER BY created_at
  LIMIT 1;
  
  -- Step 3: Add first user as owner of default organization
  IF first_user_id IS NOT NULL THEN
    INSERT INTO organization_members (organization_id, user_id, role)
    VALUES (
      '00000000-0000-0000-0000-000000000001',
      first_user_id,
      'owner'
    );
  END IF;
END $$;

-- Step 4: Migrate existing customers to default organization
-- Note: This assumes customers table already has organization_id column
UPDATE customers
SET organization_id = '00000000-0000-0000-0000-000000000001'
WHERE organization_id IS NULL;

-- Step 5: Migrate existing service orders to default organization
-- Note: This assumes service_orders table already has organization_id column
UPDATE service_orders
SET organization_id = '00000000-0000-0000-0000-000000000001'
WHERE organization_id IS NULL;

-- Step 6: Make organization_id NOT NULL (if not already)
-- Verify data was migrated before uncommenting:
-- ALTER TABLE customers ALTER COLUMN organization_id SET NOT NULL;
-- ALTER TABLE service_orders ALTER COLUMN organization_id SET NOT NULL;

-- =====================================================
-- Verification Queries
-- =====================================================

-- Check default organization was created
-- SELECT * FROM organizations WHERE id = '00000000-0000-0000-0000-000000000001';

-- Check organization member was added
-- SELECT * FROM organization_members;

-- Check customers were migrated
-- SELECT COUNT(*), organization_id FROM customers GROUP BY organization_id;

-- Check service orders were migrated
-- SELECT COUNT(*), organization_id FROM service_orders GROUP BY organization_id;
