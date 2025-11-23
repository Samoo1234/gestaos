-- README: Instruções de Migração para Multi-Tenant

## ⚠️ IMPORTANTE: Execute na ordem

### Passo 1: Backup
Faça backup do banco de dados antes de executar qualquer migração.

### Passo 2: Execute o novo schema
No painel do Supabase:
1. Vá em **SQL Editor**
2. Crie uma nova query
3. Cole o conteúdo do arquivo `schema.sql`
4. Execute

### Passo 3: Execute a migração de dados
1. No SQL Editor
2. Cole o conteúdo de `migrations/001_migrate_to_multi_tenant.sql`
3. Execute

### Passo 4: Verificação
Execute as queries de verificação no final do script de migração para confirmar que:
- Organização padrão foi criada
- Dados foram migrados
- RLS está ativo

### Comandos de Verificação

```sql
-- Verificar organizações
SELECT * FROM organizations;

-- Verificar membros
SELECT * FROM organization_members;

-- Verificar customers migrados
SELECT COUNT(*), organization_id FROM customers GROUP BY organization_id;

-- Verificar service orders migrados
SELECT COUNT(*), organization_id FROM service_orders GROUP BY organization_id;

-- Testar RLS (deve retornar apenas dados da sua org)
SELECT * FROM customers;
SELECT * FROM service_orders;
```

### Em caso de erro
Se algo der errado, restaure o backup e revise os scripts antes de executar novamente.

### Nota
Após a migração, todos os dados existentes estarão associados à organização "Minha Empresa".
Você pode renomear esta organização através da interface quando estiver pronta.
