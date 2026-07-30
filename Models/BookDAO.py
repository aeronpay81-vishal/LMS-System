class BookDAO():
	def __init__(self, DAO):
		self.db = DAO

	def _cur(self):
		from pymysql.cursors import DictCursor
		return self.db.mysql.get_db().cursor(DictCursor)

	def _conn(self):
		return self.db.mysql.get_db()

	def list(self, availability=1, status=None):
		cur = self._cur()
		if availability == 1:
			cur.execute("SELECT * FROM books WHERE availability=1")
		else:
			cur.execute("SELECT * FROM books")
		return cur.fetchall()

	def getBook(self, id):
		cur = self._cur()
		cur.execute("SELECT * FROM books WHERE id=%s", (int(id),))
		return cur.fetchone()

	def getById(self, id):
		cur = self._cur()
		cur.execute("SELECT * FROM books WHERE id=%s", (int(id),))
		return cur.fetchone()

	def available(self, id):
		book = self.getById(id)
		return book is not None and book['count'] > 0

	def add(self, book):
		conn = self._conn()
		cur = conn.cursor()
		category_id = book.get('category_id', None)
		if category_id:
			cur.execute(
				"INSERT INTO books (name, `desc`, author, availability, edition, count, image, status, category_id) VALUES(%s,%s,%s,%s,%s,%s,%s,%s,%s)",
				(book['name'], book['desc'], book['author'], int(book.get('availability', 1)), book['edition'], int(book['count']), book.get('image', ''), book.get('status', 'available'), category_id)
			)
		else:
			cur.execute(
				"INSERT INTO books (name, `desc`, author, availability, edition, count, image, status) VALUES(%s,%s,%s,%s,%s,%s,%s,%s)",
				(book['name'], book['desc'], book['author'], int(book.get('availability', 1)), book['edition'], int(book['count']), book.get('image', ''), book.get('status', 'available'))
			)
		conn.commit()
		return self.getById(cur.lastrowid)

	def update(self, book, _id):
		conn = self._conn()
		cur = conn.cursor()
		category_id = book.get('category_id', None)
		if category_id:
			cur.execute(
				"UPDATE books SET name=%s, `desc`=%s, author=%s, availability=%s, edition=%s, count=%s, image=%s, status=%s, category_id=%s WHERE id=%s",
				(book['name'], book['desc'], book['author'], int(book.get('availability', 1)), book['edition'], int(book['count']), book.get('image', ''), book.get('status', 'available'), category_id, int(_id))
			)
		else:
			cur.execute(
				"UPDATE books SET name=%s, `desc`=%s, author=%s, availability=%s, edition=%s, count=%s, image=%s, status=%s WHERE id=%s",
				(book['name'], book['desc'], book['author'], int(book.get('availability', 1)), book['edition'], int(book['count']), book.get('image', ''), book.get('status', 'available'), int(_id))
			)
		conn.commit()
		return self.getById(_id)

	def delete(self, id):
		conn = self._conn()
		cur = conn.cursor()
		cur.execute("DELETE FROM books WHERE id=%s", (int(id),))
		conn.commit()

	def reserve(self, user_id, book_id, duration='2_weeks'):
		if not self.available(book_id):
			return "err_out"
		conn = self._conn()
		cur = conn.cursor()
		cur.execute("SELECT id FROM reserve WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		if cur.fetchone():
			return "already_reserved"
		cur.execute("INSERT INTO reserve (user_id, book_id) VALUES (%s, %s)", (int(user_id), int(book_id)))
		cur.execute("UPDATE books SET count=count-1 WHERE id=%s", (int(book_id),))
		conn.commit()
		return self.getById(book_id)

	def getBooksByUser(self, user_id):
		cur = self._cur()
		cur.execute(
			"SELECT books.id, books.name, books.`desc`, books.author, books.availability, books.edition, books.count, books.image FROM books INNER JOIN reserve ON reserve.book_id = books.id WHERE reserve.user_id=%s",
			(int(user_id),)
		)
		return cur.fetchall()

	def getBooksCountByUser(self, user_id):
		cur = self._cur()
		cur.execute("SELECT COUNT(book_id) as books_count FROM reserve WHERE user_id=%s", (int(user_id),))
		return cur.fetchall()

	def getReserverdBooksByUser(self, user_id):
		cur = self._cur()
		cur.execute("SELECT GROUP_CONCAT(book_id) as user_books FROM reserve WHERE user_id=%s", (int(user_id),))
		return cur.fetchone()

	def getReservedBookIdsByUser(self, user_id):
		cur = self._cur()
		cur.execute("SELECT book_id FROM reserve WHERE user_id=%s", (int(user_id),))
		rows = cur.fetchall()
		return [int(row['book_id']) for row in rows]

	def search_book(self, name, availability=1):
		cur = self._cur()
		if availability == 1:
			cur.execute("SELECT * FROM books WHERE name LIKE %s AND availability=1", ('%' + name + '%',))
		else:
			cur.execute("SELECT * FROM books WHERE name LIKE %s", ('%' + name + '%',))
		return cur.fetchall()

	def search_by_author(self, author, availability=1):
		cur = self._cur()
		if availability == 1:
			cur.execute("SELECT * FROM books WHERE author LIKE %s AND availability=1", ('%' + author + '%',))
		else:
			cur.execute("SELECT * FROM books WHERE author LIKE %s", ('%' + author + '%',))
		return cur.fetchall()

	def search_multi_field(self, keyword, availability=1):
		cur = self._cur()
		k = '%' + keyword + '%'
		if availability == 1:
			cur.execute("SELECT * FROM books WHERE (name LIKE %s OR author LIKE %s OR `desc` LIKE %s) AND availability=1", (k, k, k))
		else:
			cur.execute("SELECT * FROM books WHERE name LIKE %s OR author LIKE %s OR `desc` LIKE %s", (k, k, k))
		return cur.fetchall()

	def getBooksByCategory(self, category_id):
		cur = self._cur()
		cur.execute("SELECT * FROM books WHERE category_id=%s", (int(category_id),))
		return cur.fetchall()

	def addToWaitingList(self, user_id, book_id):
		cur = self._cur()
		cur.execute("SELECT * FROM waiting_list WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		if cur.fetchone():
			return "already_exists"
		cur.execute("INSERT INTO waiting_list (user_id, book_id) VALUES(%s,%s)", (int(user_id), int(book_id)))
		self._conn().commit()
		return True

	def getWaitingListByBook(self, book_id):
		cur = self._cur()
		cur.execute("SELECT * FROM waiting_list WHERE book_id=%s ORDER BY created_at ASC", (int(book_id),))
		return cur.fetchall()

	def getWaitingListByUser(self, user_id):
		cur = self._cur()
		cur.execute("SELECT * FROM waiting_list WHERE user_id=%s", (int(user_id),))
		return cur.fetchall()

	def removeFromWaitingList(self, user_id, book_id):
		cur = self._cur()
		cur.execute("DELETE FROM waiting_list WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		self._conn().commit()

	def saveSearchHistory(self, user_id, keyword, search_type='all'):
		if user_id:
			cur = self._cur()
			cur.execute("INSERT INTO search_history (user_id, keyword, search_type) VALUES(%s,%s,%s)", (int(user_id), keyword, search_type))
			self._conn().commit()

	def getSearchHistory(self, user_id, limit=10):
		if user_id:
			cur = self._cur()
			cur.execute("SELECT * FROM search_history WHERE user_id=%s ORDER BY created_at DESC LIMIT %s", (int(user_id), int(limit)))
			return cur.fetchall()
		return []

	def clearSearchHistory(self, user_id):
		if user_id:
			cur = self._cur()
			cur.execute("DELETE FROM search_history WHERE user_id=%s", (int(user_id),))
			self._conn().commit()

	def addRating(self, user_id, book_id, rating, review=None):
		cur = self._cur()
		cur.execute("SELECT * FROM book_ratings WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		if cur.fetchone():
			if review:
				cur.execute("UPDATE book_ratings SET rating=%s, review=%s WHERE user_id=%s AND book_id=%s", (rating, review, int(user_id), int(book_id)))
			else:
				cur.execute("UPDATE book_ratings SET rating=%s WHERE user_id=%s AND book_id=%s", (rating, int(user_id), int(book_id)))
		else:
			if review:
				cur.execute("INSERT INTO book_ratings (user_id, book_id, rating, review) VALUES(%s,%s,%s,%s)", (int(user_id), int(book_id), rating, review))
			else:
				cur.execute("INSERT INTO book_ratings (user_id, book_id, rating) VALUES(%s,%s,%s)", (int(user_id), int(book_id), rating))
		self._conn().commit()

	def getBookRatings(self, book_id):
		cur = self._cur()
		cur.execute("SELECT * FROM book_ratings WHERE book_id=%s", (int(book_id),))
		return cur.fetchall()

	def getUserRating(self, user_id, book_id):
		cur = self._cur()
		cur.execute("SELECT * FROM book_ratings WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		return cur.fetchone()

	def getAllTags(self):
		return []

	def addTagToBook(self, book_id, tag_id):
		cur = self._cur()
		cur.execute("SELECT * FROM book_tags WHERE book_id=%s AND tag_id=%s", (int(book_id), int(tag_id)))
		if cur.fetchone():
			return "already_exists"
		cur.execute("INSERT INTO book_tags (book_id, tag_id) VALUES(%s,%s)", (int(book_id), int(tag_id)))
		self._conn().commit()

	def removeTagFromBook(self, book_id, tag_id):
		cur = self._cur()
		cur.execute("DELETE FROM book_tags WHERE book_id=%s AND tag_id=%s", (int(book_id), int(tag_id)))
		self._conn().commit()

	def getBookTags(self, book_id):
		cur = self._cur()
		cur.execute("SELECT t.* FROM tags t JOIN book_tags bt ON t.id = bt.tag_id WHERE bt.book_id=%s", (int(book_id),))
		return cur.fetchall()

	def getBooksByTag(self, tag_id):
		cur = self._cur()
		cur.execute("SELECT b.* FROM books b JOIN book_tags bt ON b.id = bt.book_id WHERE bt.tag_id=%s", (int(tag_id),))
		return cur.fetchall()

	def addToWishlist(self, user_id, book_id):
		cur = self._cur()
		cur.execute("SELECT id FROM wishlist WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		if cur.fetchone():
			return "already_exists"
		cur.execute("INSERT INTO wishlist (user_id, book_id) VALUES(%s,%s)", (int(user_id), int(book_id)))
		self._conn().commit()
		return True

	def removeFromWishlist(self, user_id, book_id):
		cur = self._cur()
		cur.execute("DELETE FROM wishlist WHERE user_id=%s AND book_id=%s", (int(user_id), int(book_id)))
		self._conn().commit()
		return True

	def getWishlistByUser(self, user_id):
		cur = self._cur()
		cur.execute("SELECT book_id FROM wishlist WHERE user_id=%s", (int(user_id),))
		rows = cur.fetchall()
		return [int(row['book_id']) for row in rows]
