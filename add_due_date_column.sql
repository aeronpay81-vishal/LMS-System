-- Add due_date and duration columns to reserve table
ALTER TABLE reserve ADD COLUMN due_date DATETIME DEFAULT NULL;
ALTER TABLE reserve ADD COLUMN duration VARCHAR(20) DEFAULT '2_weeks';
ALTER TABLE reserve ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP;
