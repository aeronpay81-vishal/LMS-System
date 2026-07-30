from flask import Blueprint, request, session, jsonify
from app import DAO
from Controllers.UserManager import UserManager
from Controllers.BookManager import BookManager
from Controllers.AdminManager import AdminManager
from Misc.functions import *

api = Blueprint('api', __name__, url_prefix='/api')

user_manager = UserManager(DAO)
book_manager = BookManager(DAO)
admin_manager = AdminManager(DAO)


def _safe_user(user):
    if not user:
        return None
    user = dict(user)
    user.pop('password', None)
    return user


@api.route('/books', methods=['GET'])
def list_books():
    books = book_manager.list()
    return jsonify(books)


@api.route('/books/<int:id>', methods=['GET'])
def get_book(id):
    book = book_manager.getBook(id)
    if book is None:
        return jsonify({'error': 'Book not found'}), 404
    return jsonify(book)


@api.route('/books/<int:id>/reserve', methods=['POST'])
def reserve_book(id):
    if 'user' not in session:
        return jsonify({'error': 'Login required'}), 401
    user_id = session['user']
    result = book_manager.reserve(user_id, id)
    if result == 'err_out':
        return jsonify({'error': 'Book is out of stock'}), 400
    if result == 'already_reserved':
        return jsonify({'error': 'You have already reserved this book'}), 400
    return jsonify({'success': True})


@api.route('/signin', methods=['POST'])
def api_signin():
    data = request.get_json(force=True, silent=True) or {}
    email = str(data.get('email', '')).strip()
    password = str(data.get('password', '')).strip()
    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    user = user_manager.signin(email, hash(password))
    if not user:
        return jsonify({'error': 'Email or password incorrect'}), 401

    session['user'] = int(user['id'])
    return jsonify({'user': _safe_user(user)})


@api.route('/signup', methods=['POST'])
def api_signup():
    data = request.get_json(force=True, silent=True) or {}
    name = str(data.get('name', '')).strip()
    email = str(data.get('email', '')).strip()
    password = str(data.get('password', '')).strip()

    if not name or not email or not password:
        return jsonify({'error': 'All fields are required'}), 400

    new_user = user_manager.signup(name, email, hash(password))
    if new_user == 'already_exists':
        return jsonify({'error': 'User already exists with this email'}), 409

    return jsonify({'message': "You've been registered!"}), 201


@api.route('/signout', methods=['POST'])
def api_signout():
    session.pop('user', None)
    return jsonify({'message': 'Signed out'})


@api.route('/admin/signin', methods=['POST'])
def api_admin_signin():
    data = request.get_json(force=True, silent=True) or {}
    email = str(data.get('email', '')).strip()
    password = str(data.get('password', '')).strip()
    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    admin = admin_manager.signin(email, hash(password))
    if not admin:
        return jsonify({'error': 'Email or password incorrect'}), 401

    session['admin'] = int(admin['id'])
    return jsonify({'admin': _safe_user(admin)})


@api.route('/admin/signout', methods=['POST'])
def api_admin_signout():
    session.pop('admin', None)
    return jsonify({'message': 'Admin signed out'})


@api.route('/admin/user', methods=['GET'])
def api_admin_user():
    if 'admin' not in session:
        return jsonify({'admin': None}), 200

    admin = admin_manager.get(session['admin'])
    return jsonify({'admin': _safe_user(admin)})


def _require_admin():
    if 'admin' not in session:
        return None
    return admin_manager.get(session['admin'])


@api.route('/admin/users', methods=['GET'])
def api_admin_users():
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    users = user_manager.list()
    return jsonify({'users': users})


@api.route('/admin/users/<int:id>', methods=['DELETE'])
def api_admin_delete_user(id):
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    user_manager.delete(id)
    return jsonify({'message': 'User deleted'})


@api.route('/admin/books', methods=['GET'])
def api_admin_books():
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    books = book_manager.list(availability=None)
    return jsonify({'books': books})


@api.route('/admin/books/<int:id>', methods=['GET'])
def api_admin_book(id):
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    book = book_manager.getBook(id)
    if book is None:
        return jsonify({'error': 'Book not found'}), 404

    return jsonify(book)


@api.route('/admin/books', methods=['POST'])
def api_admin_create_book():
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    data = request.get_json(force=True, silent=True) or {}
    name = str(data.get('name', '')).strip()
    desc = str(data.get('desc', '')).strip()
    author = str(data.get('author', '')).strip()
    edition = str(data.get('edition', '')).strip()
    count = data.get('count', 0)
    availability = int(data.get('availability', 1))
    image = str(data.get('image', '')).strip()
    status = str(data.get('status', 'available')).strip()
    category_id = data.get('category_id', None)

    print(f"CREATE BOOK - Received data - name: {name}, image: '{image}'")

    if not name or not author or not desc or not edition:
        return jsonify({'error': 'All book fields are required'}), 400

    # Validate image URL if provided
    if image and not (image.startswith('http://') or image.startswith('https://')):
        return jsonify({'error': 'Image must be a valid URL'}), 400

    try:
        count = int(count)
        if category_id:
            category_id = int(category_id)
    except (TypeError, ValueError):
        count = 0
        category_id = None

    try:
        new_book = book_manager.add(name, desc, author, edition, count, availability, image, status, category_id)
        return jsonify(new_book), 201
    except Exception as e:
        print(f"Error creating book: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


@api.route('/admin/books/<int:id>', methods=['PUT'])
def api_admin_update_book(id):
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    data = request.get_json(force=True, silent=True) or {}
    name = str(data.get('name', '')).strip()
    desc = str(data.get('desc', '')).strip()
    author = str(data.get('author', '')).strip()
    edition = str(data.get('edition', '')).strip()
    count = data.get('count', 0)
    availability = int(data.get('availability', 1))
    image = str(data.get('image', '')).strip()
    status = str(data.get('status', 'available')).strip()
    category_id = data.get('category_id', None)

    if not name or not author or not desc or not edition:
        return jsonify({'error': 'All book fields are required'}), 400

    # Validate image URL if provided
    if image and not (image.startswith('http://') or image.startswith('https://')):
        return jsonify({'error': 'Image must be a valid URL'}), 400

    try:
        count = int(count)
        if category_id:
            category_id = int(category_id)
    except (TypeError, ValueError):
        count = 0
        category_id = None

    updated_book = book_manager.update(id, name, desc, author, edition, count, availability, image, status, category_id)
    if updated_book is None:
        return jsonify({'error': 'Book not found'}), 404

    return jsonify(updated_book)


@api.route('/admin/books/<int:id>', methods=['DELETE'])
def api_admin_delete_book(id):
    admin = _require_admin()
    if not admin:
        return jsonify({'error': 'Admin login required'}), 401

    book_manager.delete(id)
    return jsonify({'message': 'Book deleted'})


@api.route('/user', methods=['GET'])
def api_user():
    if 'user' not in session:
        return jsonify({'user': None}), 200

    user = user_manager.get(session['user'])
    return jsonify({'user': _safe_user(user)})


@api.route('/user/books', methods=['GET'])
def api_user_books():
    if 'user' not in session:
        return jsonify({'books': []}), 200
    ids = book_manager.getReservedBookIdsByUser(session['user'])
    return jsonify({'books': [{'id': i} for i in ids]})


@api.route('/user/wishlist', methods=['GET'])
def api_user_wishlist():
    if 'user' not in session:
        return jsonify({'wishlist': []}), 200
    ids = book_manager.getWishlistByUser(session['user'])
    return jsonify({'wishlist': [{'id': i} for i in ids]})


@api.route('/user/wishlist/<int:book_id>', methods=['POST'])
def api_add_wishlist(book_id):
    if 'user' not in session:
        return jsonify({'error': 'Login required'}), 401
    result = book_manager.addToWishlist(session['user'], book_id)
    if result == 'already_exists':
        return jsonify({'error': 'Already in wishlist'}), 400
    return jsonify({'success': True})


@api.route('/user/wishlist/<int:book_id>', methods=['DELETE'])
def api_remove_wishlist(book_id):
    if 'user' not in session:
        return jsonify({'error': 'Login required'}), 401
    book_manager.removeFromWishlist(session['user'], book_id)
    return jsonify({'success': True})
