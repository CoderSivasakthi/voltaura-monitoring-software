-- V1__create_attendance_schema.sql
SET search_path TO attendance_schema;

CREATE TABLE work_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    department VARCHAR(100),
    start_time TIME NOT NULL DEFAULT '09:00',
    end_time TIME NOT NULL DEFAULT '18:00',
    grace_period_minutes INT NOT NULL DEFAULT 15,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ
);

CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL,
    company_id UUID NOT NULL,
    check_in_time TIMESTAMPTZ NOT NULL,
    check_out_time TIMESTAMPTZ,
    duration_minutes INT,
    status VARCHAR(50) NOT NULL DEFAULT 'PRESENT',
    is_late BOOLEAN NOT NULL DEFAULT false,
    is_flagged BOOLEAN NOT NULL DEFAULT false,
    flag_reason TEXT,
    check_in_latitude DOUBLE PRECISION,
    check_in_longitude DOUBLE PRECISION,
    trust_score_snapshot DECIMAL(5,2),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ
);

CREATE TABLE trust_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL,
    score DECIMAL(5,2) NOT NULL DEFAULT 100.0,
    face_match_score DECIMAL(5,2),
    gps_accuracy_score DECIMAL(5,2),
    on_time_rate DECIMAL(5,2),
    consecutive_attendance_days INT DEFAULT 0,
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_attendance_employee ON attendance_records(employee_id);
CREATE INDEX idx_attendance_company ON attendance_records(company_id);
CREATE INDEX idx_attendance_checkin ON attendance_records(check_in_time DESC);
CREATE INDEX idx_trust_employee ON trust_scores(employee_id);
CREATE UNIQUE INDEX idx_trust_employee_latest ON trust_scores(employee_id, calculated_at DESC);
