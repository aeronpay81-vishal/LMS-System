-- Create book ratings table
CREATE TABLE IF NOT EXISTS book_ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  book_id INT NOT NULL,
  user_id INT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_book_rating (user_id, book_id)
);

-- Add average_rating column to books table
ALTER TABLE books ADD COLUMN average_rating DECIMAL(3,2) DEFAULT NULL;
ALTER TABLE books ADD COLUMN rating_count INT DEFAULT 0;
