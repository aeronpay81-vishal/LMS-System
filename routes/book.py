from flask import Blueprint, g, session, redirect, render_template, request, jsonify, Response
from markupsafe import escape
from app import DAO

from Controllers.UserManager import UserManager
from Controllers.BookManager import BookManager
import re

book_view = Blueprint('book_routes', __name__, template_folder='/templates')

book_manager = BookManager(DAO)
user_manager = UserManager(DAO)

@book_view.route('/books/', defaults={'id': None})
@book_view.route('/books/<int:id>')
def home(id):
	user_manager.user.set_session(session, g)

	if id != None:
		b = book_manager.getBook(id)

		print('----------------------------')
		print(b)

		user_books={}
		if user_manager.user.isLoggedIn():
			user_books = book_manager.getReserverdBooksByUser(user_id=user_manager.user.uid())['user_books'].split(',')
		
		if b and len(b) <1:
			return render_template('book_view.html', error="No book found!")

		return render_template("book_view.html", books=b, g=g, user_books=user_books)
	else:
		b = book_manager.list()

		user_books=[]
		if user_manager.user.isLoggedIn():
			reserved_books = book_manager.getReserverdBooksByUser(user_id=user_manager.user.uid())
			
			if reserved_books is not None:
				user_books = reserved_books['user_books'].split(',')
		
		print("---------------------------------------")
		print(user_books)

		if b and len(b) <1:
			return render_template('books.html', error="No books found!")
	
		return render_template("books.html", books=b, g=g, user_books=user_books)


	return render_template("books.html", books=b, g=g)


@book_view.route('/books/add/<id>', methods=['GET'])
@user_manager.user.login_required
def add(id):
	user_id = user_manager.user.uid()
	duration = request.args.get('duration', '2_weeks')  # Variation: reservation duration
	book_manager.reserve(user_id, id, duration)

	b = book_manager.list()
	user_manager.user.set_session(session, g)
	
	return render_template("books.html", msg="Book reserved", books=b, g=g)


@book_view.route('/books/waitlist/<id>', methods=['GET'])
@user_manager.user.login_required
def add_to_waitlist(id):
	user_id = user_manager.user.uid()
	result = book_manager.addToWaitingList(user_id, id)
	
	if result == "already_exists":
		return render_template("books.html", error="You are already on the waiting list for this book", books=book_manager.list(), g=g)
	
	return render_template("books.html", msg="Added to waiting list", books=book_manager.list(), g=g)


@book_view.route('/books/waitlist/remove/<id>', methods=['GET'])
@user_manager.user.login_required
def remove_from_waitlist(id):
	user_id = user_manager.user.uid()
	book_manager.removeFromWaitingList(user_id, id)
	return render_template("books.html", msg="Removed from waiting list", books=book_manager.list(), g=g)


@book_view.route('/books/search', methods=['GET'])
def search():
	user_manager.user.set_session(session, g)

	if "keyword" not in request.args:
		return render_template("search.html")

	keyword = request.args["keyword"]
	search_type = request.args.get("type", "all")  # Variation: search by title, author, description, or all

	# Validation
	if len(keyword)<1:
		return redirect('/books')
	if len(keyword) > 100:
		return render_template('books.html', error="Search term must be less than 100 characters")
	# Sanitize keyword to prevent SQL injection
	if not re.match(r'^[a-zA-Z0-9\s\-\_]+$', keyword):
		return render_template('books.html', error="Invalid search characters")

	# Save search history for logged-in users
	if user_manager.user.isLoggedIn():
		book_manager.saveSearchHistory(user_manager.user.uid(), keyword, search_type)

	# Variation: different search types
	if search_type == "author":
		d=book_manager.search_by_author(keyword)
	elif search_type == "description":
		d=book_manager.search_multi_field(keyword)
	elif search_type == "title":
		d=book_manager.search_book(keyword)
	else:
		d=book_manager.search_multi_field(keyword)

	if len(d) >0:
		return render_template("books.html", search=True, books=d, count=len(d), keyword=escape(keyword), search_type=search_type, g=g)

	return render_template('books.html', error="No books found!", keyword=escape(keyword))

