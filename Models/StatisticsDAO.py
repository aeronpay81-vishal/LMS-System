class StatisticsDAO():
	def __init__(self, DAO):
		self.db = DAO

	def getOverallStats(self):
		# Get overall library statistics
		stats = {}
		
		# Total books
		total_books = self.db.query("SELECT COUNT(*) as count FROM books").fetchone()
		stats['total_books'] = total_books['count'] if total_books else 0
		
		# Available books
		available_books = self.db.query("SELECT COUNT(*) as count FROM books WHERE count > 0").fetchone()
		stats['available_books'] = available_books['count'] if available_books else 0
		
		# Total users
		total_users = self.db.query("SELECT COUNT(*) as count FROM users").fetchone()
		stats['total_users'] = total_users['count'] if total_users else 0
		
		# Active reservations
		active_reservations = self.db.query("SELECT COUNT(*) as count FROM reserve").fetchone()
		stats['active_reservations'] = active_reservations['count'] if active_reservations else 0
		
		# Books by category
		books_by_category = self.db.query("""
			SELECT c.name, COUNT(b.id) as count 
			FROM categories c 
			LEFT JOIN books b ON c.id = b.category_id 
			GROUP BY c.id, c.name
		""").fetchall()
		stats['books_by_category'] = books_by_category
		
		# Recent activity
		recent_reservations = self.db.query("""
			SELECT r.*, u.name as user_name, b.name as book_name 
			FROM reserve r 
			JOIN users u ON r.user_id = u.id 
			JOIN books b ON r.book_id = b.id 
			ORDER BY r.created_at DESC LIMIT 10
		""").fetchall()
		stats['recent_reservations'] = recent_reservations
		
		return stats

	def getBookPopularityStats(self):
		# Get most popular books (most reserved)
		popular_books = self.db.query("""
			SELECT b.name, b.author, COUNT(r.id) as reservation_count 
			FROM books b 
			LEFT JOIN reserve r ON b.id = r.book_id 
			GROUP BY b.id 
			ORDER BY reservation_count DESC LIMIT 10
		""").fetchall()
		return popular_books

	def getUserActivityStats(self):
		# Get most active users
		active_users = self.db.query("""
			SELECT u.name, u.email, COUNT(r.id) as reservation_count 
			FROM users u 
			LEFT JOIN reserve r ON u.id = r.user_id 
			GROUP BY u.id 
			ORDER BY reservation_count DESC LIMIT 10
		""").fetchall()
		return active_users

	def getAvailabilityStats(self):
		# Get availability distribution
		availability_stats = self.db.query("""
			SELECT 
				COUNT(CASE WHEN count > 5 THEN 1 END) as high_availability,
				COUNT(CASE WHEN count BETWEEN 1 AND 5 THEN 1 END) as medium_availability,
				COUNT(CASE WHEN count = 0 THEN 1 END) as no_availability
			FROM books
		""").fetchone()
		return availability_stats
