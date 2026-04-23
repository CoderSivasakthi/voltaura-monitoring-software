-- V2__add_created_by_to_devices.sql
SET search_path TO auth_schema;

ALTER TABLE devices ADD COLUMN IF NOT EXISTS created_by VARCHAR(255);
