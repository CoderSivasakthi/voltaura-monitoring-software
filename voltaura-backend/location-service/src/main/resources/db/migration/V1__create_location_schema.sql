-- V1__create_location_schema.sql
SET search_path TO location_schema;

CREATE TABLE geofences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    name VARCHAR(200) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('CIRCLE', 'POLYGON')),
    center_latitude DOUBLE PRECISION,
    center_longitude DOUBLE PRECISION,
    radius_meters DOUBLE PRECISION,
    is_active BOOLEAN NOT NULL DEFAULT true,
    enforcement_mode VARCHAR(20) NOT NULL DEFAULT 'STRICT' CHECK (enforcement_mode IN ('STRICT', 'WARNING', 'PASSIVE')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ
);

CREATE TABLE geofence_vertices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    geofence_id UUID NOT NULL REFERENCES geofences(id) ON DELETE CASCADE,
    vertex_order INT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL
);

CREATE TABLE location_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL,
    company_id UUID NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    accuracy DOUBLE PRECISION,
    is_inside_geofence BOOLEAN,
    is_mock_location BOOLEAN NOT NULL DEFAULT false,
    device_speed DOUBLE PRECISION,
    ip_address VARCHAR(45),
    is_vpn BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE spoof_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL,
    company_id UUID NOT NULL,
    alert_type VARCHAR(50) NOT NULL,
    description TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    metadata JSONB,
    resolved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_location_logs_employee ON location_logs(employee_id);
CREATE INDEX idx_location_logs_created ON location_logs(created_at DESC);
CREATE INDEX idx_spoof_alerts_employee ON spoof_alerts(employee_id);
CREATE INDEX idx_geofences_company ON geofences(company_id);
