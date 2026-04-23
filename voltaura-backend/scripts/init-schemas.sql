-- VoltAura Database Schema Initialisation
-- Run once on first Postgres startup

-- Create a second database named 'voltaura' for services that might expect it
-- Note: This script runs on 'voltaura_db' by default. 
-- We'll also use this to ensure schemas exist in the primary DB.

-- Auth Service Schema
CREATE SCHEMA IF NOT EXISTS auth_schema;

-- Attendance Service Schema
CREATE SCHEMA IF NOT EXISTS attendance_schema;

-- Location Service Schema
CREATE SCHEMA IF NOT EXISTS location_schema;

-- Notification Service Schema
CREATE SCHEMA IF NOT EXISTS notification_schema;

-- Analytics Service Schema
CREATE SCHEMA IF NOT EXISTS analytics_schema;

-- Fraud Service Schema
CREATE SCHEMA IF NOT EXISTS fraud_schema;

-- Grant all schemas to user
GRANT ALL ON SCHEMA auth_schema TO voltaura;
GRANT ALL ON SCHEMA attendance_schema TO voltaura;
GRANT ALL ON SCHEMA location_schema TO voltaura;
GRANT ALL ON SCHEMA notification_schema TO voltaura;
GRANT ALL ON SCHEMA analytics_schema TO voltaura;
GRANT ALL ON SCHEMA fraud_schema TO voltaura;
