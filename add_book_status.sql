-- Add status column to books table for enhanced book status
ALTER TABLE books ADD COLUMN status VARCHAR(20) DEFAULT 'available';
-- Update existing books to have 'available' status
UPDATE books SET status = 'available' WHERE status IS NULL;
