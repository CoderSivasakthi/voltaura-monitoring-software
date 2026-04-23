-- V2__add_created_by_to_attendance_records.sql
SET search_path TO attendance_schema;

ALTER TABLE attendance_records
    ADD COLUMN IF NOT EXISTS created_by VARCHAR(255);
