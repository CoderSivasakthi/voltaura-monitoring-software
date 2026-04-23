-- V3__seed_test_user.sql
SET search_path TO auth_schema;

INSERT INTO roles (id, name, created_at)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'ROLE_SUPERADMIN', now())
ON CONFLICT (name) DO NOTHING;

INSERT INTO employees (id, email, password_hash, first_name, last_name, company_id, is_active, is_deleted, created_at)
VALUES 
    ('22222222-2222-2222-2222-222222222222', 'admin@thevoltaura.com', '$2b$12$zMo/NcLKqRbW3aQ9qyWwG.z/BZo1wjBwCeUHP.yV4RNDq3j3245R2', 'Admin', 'User', '00000000-0000-0000-0000-000000000000', true, false, now())
ON CONFLICT (email) DO NOTHING;

INSERT INTO employee_roles (employee_id, role_id)
SELECT '22222222-2222-2222-2222-222222222222', id FROM roles WHERE name = 'ROLE_SUPERADMIN'
ON CONFLICT DO NOTHING;
