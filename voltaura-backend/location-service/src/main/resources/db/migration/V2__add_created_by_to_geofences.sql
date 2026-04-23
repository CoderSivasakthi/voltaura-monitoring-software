-- V2__add_created_by_to_geofences.sql
SET search_path TO location_schema;

ALTER TABLE geofences
    ADD COLUMN IF NOT EXISTS created_by VARCHAR(255);
