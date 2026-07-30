-- Create tags table
CREATE TABLE IF NOT EXISTS tags (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create book_tags junction table for many-to-many relationship
CREATE TABLE IF NOT EXISTS book_tags (
  book_id INT NOT NULL,
  tag_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (book_id, tag_id),
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- Insert some default tags
INSERT INTO tags (name) VALUES 
('Fiction'),
('Non-Fiction'),
('Classic'),
('Bestseller'),
('Award Winner'),
('Educational'),
('Reference'),
('Children'),
('Young Adult'),
('Science Fiction'),
('Fantasy'),
('Mystery'),
('Romance'),
('Biography'),
('History');
