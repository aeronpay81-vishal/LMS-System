-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add category_id column to books table
ALTER TABLE books ADD COLUMN category_id INT DEFAULT NULL;
ALTER TABLE books ADD CONSTRAINT fk_category FOREIGN KEY (category_id) REFERENCES categories(id);

-- Insert default categories
INSERT INTO categories (name, description) VALUES 
('Fiction', 'Fictional literature including novels and short stories'),
('Non-Fiction', 'Factual books including biographies, history, and science'),
('Science', 'Scientific books covering various fields'),
('Technology', 'Books about technology, programming, and computing'),
('Business', 'Business and finance related books'),
('Arts', 'Books about arts, music, and literature'),
('Education', 'Educational materials and textbooks'),
('Health', 'Health and wellness books'),
('Children', 'Books for children and young adults'),
('Other', 'Books that don fit into other categories');
