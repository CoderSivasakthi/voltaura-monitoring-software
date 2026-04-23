-- V1__create_analytics_schema.sql
SET search_path TO analytics_schema;

CREATE TABLE daily_attendance_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    summary_date DATE NOT NULL,
    department VARCHAR(100),
    total_employees INT NOT NULL DEFAULT 0,
    present_count INT NOT NULL DEFAULT 0,
    late_count INT NOT NULL DEFAULT 0,
    absent_count INT NOT NULL DEFAULT 0,
    avg_trust_score DECIMAL(5,2),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, summary_date, department)
);

CREATE TABLE fraud_event_counts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    event_date DATE NOT NULL,
    event_type VARCHAR(50) NOT NULL,
    count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, event_date, event_type)
);

CREATE INDEX idx_daily_summaries_company_date ON daily_attendance_summaries(company_id, summary_date DESC);
CREATE INDEX idx_fraud_counts_company ON fraud_event_counts(company_id, event_date DESC);
