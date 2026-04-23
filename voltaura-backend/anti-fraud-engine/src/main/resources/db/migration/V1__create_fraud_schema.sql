-- V1__create_fraud_schema.sql
SET search_path TO fraud_schema;

CREATE TABLE fraud_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID,
    rule_name VARCHAR(200) NOT NULL,
    rule_type VARCHAR(50) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    action VARCHAR(50) NOT NULL DEFAULT 'FLAG',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE fraud_incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL,
    company_id UUID NOT NULL,
    incident_type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    description TEXT,
    raw_payload JSONB,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    reviewed_by UUID,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_fraud_incidents_employee ON fraud_incidents(employee_id);
CREATE INDEX idx_fraud_incidents_company ON fraud_incidents(company_id);
CREATE INDEX idx_fraud_incidents_status ON fraud_incidents(status, created_at DESC);
