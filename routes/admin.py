from flask import Blueprint, g, session, redirect, render_template, request, jsonify, Response
from markupsafe import escape
from app import DAO
from Misc.functions import *
import csv
import io

from Controllers.AdminManager import AdminManager
from Controllers.BookManager import BookManager
from Controllers.UserManager import UserManager
from Controllers.StatisticsManager import StatisticsManager
import re

admin_view = Blueprint('admin_routes', __name__, template_folder='../templates/admin/', url_prefix='/admin')

book_manager = BookManager(DAO)
user_manager = UserManager(DAO)
admin_manager = AdminManager(DAO)
stats_manager = StatisticsManager(DAO)


@admin_view.route('/dashboard', methods=['GET'])
@admin_manager.admin.login_required
def dashboard():
	admin_manager.admin.set_session(session, g)
	
	# Get statistics data
	overall_stats = stats_manager.getOverallStats()
	popular_books = stats_manager.getBookPopularityStats()
	active_users = stats_manager.getUserActivityStats()
	availability_stats = stats_manager.getAvailabilityStats()
	
	return render_template('admin/dashboard.html', g=g, stats=overall_stats, popular_books=popular_books, active_users=active_users, availability=availability_stats)


@admin_view.route('/', methods=['GET'])
@admin_manager.admin.login_required
def home():
	admin_manager.admin.set_session(session, g)

	return render_template('admin/home.html', g=g)


@admin_view.route('/signin/', methods=['GET', 'POST'])
@admin_manager.admin.redirect_if_login
def signin():
	g.bg = 1
	
	if request.method == 'POST':
		_form = request.form
		email = str(_form["email"])
		password = str(_form["password"])

		# Validation
		if len(email)<1 or len(password)<1:
			return render_template('admin/signin.html', error="Email and password are required")
		
		# Email format validation
		if not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
			return render_template('admin/signin.html', error="Invalid email format")
		
		# Password length validation
		if len(password) < 6:
			return render_template('admin/signin.html', error="Password must be at least 6 characters")

		d = admin_manager.signin(email, hash(password))

		if d and len(d)>0:
			session['admin'] = int(d["id"])

			return redirect("/admin")

		return render_template('admin/signin.html', error="Email or password incorrect")

	return render_template('admin/signin.html')


@admin_view.route('/signout/', methods=['GET'])
@admin_manager.admin.login_required
def signout():
	admin_manager.signout()

	return redirect("/admin/", code=302)


@admin_view.route('/users/view/', methods=['GET'])
@admin_manager.admin.login_required
def users_view():
	admin_manager.admin.set_session(session, g)

	id = int(admin_manager.admin.uid())
	admin = admin_manager.get(id)
	myusers = admin_manager.getUsersList()

	return render_template('users.html', g=g, admin=admin, users=myusers)



@admin_view.route('/books/', methods=['GET'])
@admin_manager.admin.login_required
def books():
	admin_manager.admin.set_session(session, g)

	id = int(admin_manager.admin.uid())
	admin = admin_manager.get(id)
	mybooks = book_manager.list(availability=0)

	return render_template('books/views.html', g=g, books=mybooks, admin=admin)

@admin_view.route('/books/<int:id>')
@admin_manager.admin.login_required
def view_book(id):
	admin_manager.admin.set_session(session, g)

	if id != None:
		b = book_manager.getBook(id)
		users = user_manager.getUsersByBook(id)

		print('----------------------------')
		print(users)
		
		if b and len(b) <1:
			return render_template('books/book_view.html', error="No book found!")

		return render_template("books/book_view.html", books=b, books_owners=users, g=g)


@admin_view.route('/books/add', methods=['GET', 'POST'])
@admin_manager.admin.login_required
def book_add():
	admin_manager.admin.set_session(session, g)
	
	return render_template('books/add.html', g=g)


@admin_view.route('/books/edit/<int:id>', methods=['GET', 'POST'])
@admin_manager.admin.login_required
def book_edit(id):
	admin_manager.admin.set_session(session, g)

	if id != None:
		b = book_manager.getBook(id)

		if b and len(b) <1:
			return render_template('edit.html', error="No book found!")

		return render_template("books/edit.html", book=b, g=g)
	
	return redirect('/books')

@admin_view.route('/books/delete/<int:id>', methods=['GET'])
@admin_manager.admin.login_required
def book_delete(id):
	id = int(id)

	if id is not None:
		book_manager.delete(id)
	
	return redirect('/admin/books/')


@admin_view.route('/books/bulk-delete', methods=['POST'])
@admin_manager.admin.login_required
def bulk_delete_books():
	admin_manager.admin.set_session(session, g)
	
	book_ids = request.form.getlist('book_ids')
	
	if book_ids:
		for book_id in book_ids:
			book_manager.delete(int(book_id))
	
	return redirect('/admin/books/')


@admin_view.route('/books/bulk-update', methods=['POST'])
@admin_manager.admin.login_required
def bulk_update_books():
	admin_manager.admin.set_session(session, g)
	
	book_ids = request.form.getlist('book_ids')
	new_status = request.form.get('status')
	new_category = request.form.get('category_id')
	
	if book_ids:
		for book_id in book_ids:
			book = book_manager.getBook(int(book_id))
			if book:
				update_data = {
					'name': book['name'],
					'desc': book.get('desc', ''),
					'author': book['author'],
					'edition': book['edition'],
					'count': book['count'],
					'availability': book['availability'],
					'image': book.get('image', ''),
					'status': new_status if new_status else book.get('status', 'available'),
					'category_id': new_category if new_category else book.get('category_id')
				}
				book_manager.update(int(book_id), **update_data)
	
	return redirect('/admin/books/')


@admin_view.route('/books/export/csv', methods=['GET'])
@admin_manager.admin.login_required
def export_books_csv():
	admin_manager.admin.set_session(session, g)
	
	books = book_manager.list(availability=0)
	
	# Create CSV response
	output = io.StringIO()
	writer = csv.writer(output)
	
	# Write header
	writer.writerow(['ID', 'Title', 'Author', 'Edition', 'Count', 'Availability', 'Status', 'Category'])
	
	# Write data
	for book in books:
		writer.writerow([
			book.get('id', ''),
			book.get('name', ''),
			book.get('author', ''),
			book.get('edition', ''),
			book.get('count', 0),
			book.get('availability', 1),
			book.get('status', 'available'),
			book.get('category_id', '')
		])
	
	# Create response
	output.seek(0)
	response = Response(output.getvalue(), mimetype='text/csv')
	response.headers['Content-Disposition'] = 'attachment; filename=books_export.csv'
	return response


@admin_view.route('/users/export/csv', methods=['GET'])
@admin_manager.admin.login_required
def export_users_csv():
	admin_manager.admin.set_session(session, g)
	
	users = user_manager.list()
	
	# Create CSV response
	output = io.StringIO()
	writer = csv.writer(output)
	
	# Write header
	writer.writerow(['ID', 'Name', 'Email', 'Bio', 'Mobile', 'Locked', 'Created At', 'Books Owned'])
	
	# Write data
	for user in users:
		writer.writerow([
			user.get('id', ''),
			user.get('name', ''),
			user.get('email', ''),
			user.get('bio', ''),
			user.get('mob', ''),
			user.get('lock', 0),
			user.get('created_at', ''),
			user.get('books_owned', 0)
		])
	
	# Create response
	output.seek(0)
	response = Response(output.getvalue(), mimetype='text/csv')
	response.headers['Content-Disposition'] = 'attachment; filename=users_export.csv'
	return response


@admin_view.route('/books/export/json', methods=['GET'])
@admin_manager.admin.login_required
def export_books_json():
	admin_manager.admin.set_session(session, g)
	
	books = book_manager.list(availability=0)
	
	# Convert to JSON-serializable format
	books_data = []
	for book in books:
		books_data.append({
			'id': book.get('id'),
			'name': book.get('name'),
			'author': book.get('author'),
			'edition': book.get('edition'),
			'count': book.get('count'),
			'availability': book.get('availability'),
			'status': book.get('status'),
			'category_id': book.get('category_id')
		})
	
	return jsonify(books_data)


@admin_view.route('/books/search', methods=['GET'])
def search():
	admin_manager.admin.set_session(session, g)

	if "keyword" not in request.args:
		return render_template("books/view.html")

	keyword = request.args["keyword"]
	search_type = request.args.get("type", "all")  # Variation: search by title, author, or all

	# Validation
	if len(keyword)<1:
		return redirect('/admin/books')
	if len(keyword) > 100:
		return render_template('books/views.html', error="Search term must be less than 100 characters")
	# Sanitize keyword to prevent SQL injection
	if not re.match(r'^[a-zA-Z0-9\s\-\_]+$', keyword):
		return render_template('books/views.html', error="Invalid search characters")

	id = int(admin_manager.admin.uid())
	admin = admin_manager.get(id)

	# Variation: different search types
	if search_type == "author":
		d = book_manager.search_by_author(keyword, 0)
	elif search_type == "title":
		d = book_manager.search_book(keyword, 0)
	else:
		d = book_manager.search(keyword, 0)

	if len(d) >0:
		return render_template("books/views.html", search=True, books=d, count=len(d), keyword=escape(keyword), search_type=search_type, g=g, admin=admin)

	return render_template('books/views.html', error="No books found!", keyword=escape(keyword))

