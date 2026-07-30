from App.Books import Books

class BookManager():
	def __init__(self, DAO):
		self.misc = Books(DAO.db.book)
		self.dao = self.misc.dao

	def list(self, availability=1, user_id=None, status=None):
		if user_id is not None:
			book_list = self.dao.listByUser(user_id)
		else:
			book_list = self.dao.list(availability, status)

		return book_list

	def getReserverdBooksByUser(self, user_id):
		books = self.dao.getReserverdBooksByUser(user_id)

		return books

	def getBook(self, id):
		books = self.dao.getBook(id)

		return books

	def search(self, keyword, availability=1):
		books = self.dao.search_book(keyword, availability)

		return books

	def search_by_author(self, keyword, availability=1):
		books = self.dao.search_by_author(keyword, availability)

		return books

	def search_multi_field(self, keyword, availability=1):
		books = self.dao.search_multi_field(keyword, availability)

		return books

	def addToWaitingList(self, user_id, book_id):
		return self.dao.addToWaitingList(user_id, book_id)

	def getWaitingListByBook(self, book_id):
		return self.dao.getWaitingListByBook(book_id)

	def getWaitingListByUser(self, user_id):
		return self.dao.getWaitingListByUser(user_id)

	def removeFromWaitingList(self, user_id, book_id):
		return self.dao.removeFromWaitingList(user_id, book_id)

	def saveSearchHistory(self, user_id, keyword, search_type='all'):
		return self.dao.saveSearchHistory(user_id, keyword, search_type)

	def getSearchHistory(self, user_id, limit=10):
		return self.dao.getSearchHistory(user_id, limit)

	def clearSearchHistory(self, user_id):
		return self.dao.clearSearchHistory(user_id)

	def addTagToBook(self, book_id, tag_id):
		return self.dao.addTagToBook(book_id, tag_id)

	def removeTagFromBook(self, book_id, tag_id):
		return self.dao.removeTagFromBook(book_id, tag_id)

	def getBookTags(self, book_id):
		return self.dao.getBookTags(book_id)

	def getAllTags(self):
		return self.dao.getAllTags()

	def getBooksByTag(self, tag_id):
		return self.dao.getBooksByTag(tag_id)

	def reserve(self, user_id, book_id, duration='2_weeks'):
		return self.dao.reserve(user_id, book_id, duration)

	def getReservedBookIdsByUser(self, user_id):
		return self.dao.getReservedBookIdsByUser(user_id)

	def getUserBooks(self, user_id):
		books = self.dao.getBooksByUser(user_id)

		return books

	def getUserBooksCount(self, user_id):
		books = self.dao.getBooksCountByUser(user_id)

		return books

	def delete(self, id):
		self.dao.delete(id)

	def add(self, name, desc, author, edition, count, availability=1, image='', status='available', category_id=None):
		book_info = {
			"name": name, "desc": desc, "author": author, "edition": edition,
			"count": count, "availability": availability, "image": image,
			"status": status, "category_id": category_id,
		}
		return self.dao.add(book_info)

	def update(self, id, name, desc, author, edition, count, availability=1, image='', status='available', category_id=None):
		book_info = {
			"name": name, "desc": desc, "author": author, "edition": edition,
			"count": count, "availability": availability, "image": image,
			"status": status, "category_id": category_id,
		}
		return self.dao.update(book_info, id)

	def addToWishlist(self, user_id, book_id):
		return self.dao.addToWishlist(user_id, book_id)

	def removeFromWishlist(self, user_id, book_id):
		return self.dao.removeFromWishlist(user_id, book_id)

	def getWishlistByUser(self, user_id):
		return self.dao.getWishlistByUser(user_id)