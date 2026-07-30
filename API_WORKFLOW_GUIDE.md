# API to Admin to Component Workflow Guide

## Overview
This document explains how data flows from the Backend API → Admin Routes → React Components in the Library Management System.

---

## 1. BACKEND LAYER (Flask API)

### Location: `/routes/` and `/Controllers/`

#### Example: Get All Books API
**File: `routes/api.py`**
```python
@app.route('/api/books', methods=['GET'])
def get_books():
    """
    API Endpoint that returns all books
    Returns: JSON list of books
    """
    books = BookManager.get_all_books()
    return jsonify([book.to_dict() for book in books])
```

**Response Format:**
```json
[
  {
    "id": 1,
    "name": "The Art of Being Alone",
    "author": "Renuka Gavrani",
    "desc": "Loneliness Was My Cage...",
    "edition": "1st Edition",
    "count": 5,
    "image": "/static/images/books/book1.jpg"
  },
  {
    "id": 2,
    "name": "Atomic Habits",
    "author": "James Clear",
    "desc": "Tiny Changes, Remarkable Results",
    "edition": "2nd Edition",
    "count": 3,
    "image": "/static/images/books/book2.jpg"
  }
]
```

---

## 2. ADMIN ROUTES LAYER (Flask Admin Routes)

### Location: `/routes/admin.py`

#### Example: Admin Get Books Route
```python
@admin_bp.route('/admin/books', methods=['GET'])
def admin_books():
    """
    Admin route that fetches books and renders admin template
    """
    books = BookManager.get_all_books()
    return render_template('admin/books.html', books=books)
```

**What happens:**
1. Admin accesses `/admin/books`
2. Flask calls `BookManager.get_all_books()`
3. Data is passed to template
4. HTML is rendered and sent to browser

---

## 3. FRONTEND LAYER (React Components)

### Location: `/frontend/src/`

#### Step 1: Fetch Data from API
**File: `src/services/api.js` (or in component)**

```javascript
// Fetch books from API
async function fetchBooks() {
  try {
    const response = await fetch('/api/books')
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching books:', error)
    return []
  }
}
```

#### Step 2: Store in State (App.jsx)
**File: `src/App.jsx`**

```javascript
import { useState, useEffect } from 'react'
import HomePage from './pages/HomePage'

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch books when component mounts
    fetchBooks()
      .then(data => {
        setBooks(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="app">
      {/* Pass books to HomePage */}
      <HomePage books={books} />
    </div>
  )
}

export default App
```

#### Step 3: Pass to Page Component
**File: `src/pages/HomePage.jsx`**

```javascript
function HomePage({ books }) {
  // Receive books from App.jsx
  
  const featuredBooks = books.slice(0, 6)
  
  return (
    <div className="home-page">
      <section className="featured-section">
        <div className="books-grid">
          {/* Pass each book to BookCard */}
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
```

#### Step 4: Display in Component
**File: `src/components/BookCard.jsx`**

```javascript
function BookCard({ book }) {
  // Receive individual book object
  
  return (
    <div className="book-card">
      {/* Display book image */}
      <div className="book-card-image-container">
        {book.image ? (
          <img 
            src={book.image} 
            alt={book.name}
            className="book-card-image"
          />
        ) : (
          <div className="book-card-placeholder">
            {book.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Display book info */}
      <div className="book-card-content">
        <h3 className="book-card-title">{book.name}</h3>
        <p className="book-card-author">by {book.author}</p>
        <p className="book-card-description">{book.desc}</p>
        <span className="book-card-edition">{book.edition}</span>
      </div>
    </div>
  )
}

export default BookCard
```

---

## 4. COMPLETE DATA FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Flask)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Database (MySQL)                                    │   │
│  │  - books table                                       │   │
│  │  - users table                                       │   │
│  │  - reservations table                               │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Controllers (BookManager, UserManager)             │   │
│  │  - get_all_books()                                   │   │
│  │  - add_book()                                        │   │
│  │  - delete_book()                                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes (api.py, admin.py)                          │   │
│  │  - GET /api/books                                    │   │
│  │  - POST /api/books                                   │   │
│  │  - DELETE /api/books/<id>                            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↓ (JSON Response)
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND (React)                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  App.jsx (State Management)                         │   │
│  │  - const [books, setBooks] = useState([])           │   │
│  │  - useEffect(() => fetchBooks())                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓ (Props)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages (HomePage, BooksPage, AdminHomePage)         │   │
│  │  - Receive books from App.jsx                       │   │
│  │  - Filter/Sort books                                │   │
│  │  - Pass to components                               │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓ (Props)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Components (BookCard, Navbar, Hero)                │   │
│  │  - Display data                                      │   │
│  │  - Handle user interactions                          │   │
│  │  - Send updates back to API                          │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓ (UI)                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Browser (User sees book cards, images, info)       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. REAL EXAMPLE: BOOK DISPLAY WORKFLOW

### Step 1: User visits Home Page
```
URL: http://localhost:5174/
```

### Step 2: App.jsx Mounts
```javascript
useEffect(() => {
  fetch('/api/books')
    .then(res => res.json())
    .then(data => setBooks(data))
}, [])
```

### Step 3: API Request
```
GET /api/books
↓
Flask calls: BookManager.get_all_books()
↓
Returns JSON with 12 books
```

### Step 4: State Updated
```javascript
setBooks([
  { id: 1, name: "The Art of Being Alone", image: "...", ... },
  { id: 2, name: "Atomic Habits", image: "...", ... },
  ...
])
```

### Step 5: HomePage Receives Books
```javascript
<HomePage books={books} />
```

### Step 6: HomePage Slices Data
```javascript
const featuredBooks = books.slice(0, 6)
const trendingBooks = books.slice(6, 12)
```

### Step 7: BookCard Renders
```javascript
{featuredBooks.map((book) => (
  <BookCard key={book.id} book={book} />
))}
```

### Step 8: User Sees
```
┌─────────────────────────────┐
│  Book Image                 │
│  "The Art of Being Alone"   │
│  by Renuka Gavrani          │
│  "Loneliness Was My Cage"   │
│  1st Edition                │
└─────────────────────────────┘
```

---

## 6. ADMIN WORKFLOW EXAMPLE

### Admin Adding a Book

#### Step 1: Admin Form Submission
**File: `src/pages/AdminBookFormPage.jsx`**
```javascript
async function handleAddBook(formData) {
  const response = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: formData.name,
      author: formData.author,
      desc: formData.desc,
      edition: formData.edition,
      count: formData.count,
      image: formData.image
    })
  })
  
  if (response.ok) {
    // Book added successfully
    navigate('/admin/books')
  }
}
```

#### Step 2: Backend Receives Request
**File: `routes/api.py`**
```python
@app.route('/api/books', methods=['POST'])
def add_book():
    data = request.json
    
    # Create new book
    new_book = BookManager.add_book(
        name=data['name'],
        author=data['author'],
        desc=data['desc'],
        edition=data['edition'],
        count=data['count'],
        image=data['image']
    )
    
    return jsonify(new_book.to_dict()), 201
```

#### Step 3: Database Updated
```
INSERT INTO books (name, author, desc, edition, count, image)
VALUES ('New Book', 'Author Name', 'Description', '1st', 5, '/path/to/image.jpg')
```

#### Step 4: Frontend Updates
```javascript
// App.jsx re-fetches books
setBooks([...books, newBook])
```

#### Step 5: UI Updates
```
New book appears in:
- HomePage featured section
- BooksPage grid
- Admin books list
```

---

## 7. KEY COMPONENTS IN THIS PROJECT

| Component | Purpose | Receives | Sends |
|-----------|---------|----------|-------|
| **App.jsx** | Main state management | - | books, users, wishlist |
| **HomePage.jsx** | Display featured books | books | - |
| **BooksPage.jsx** | Display all books with filters | books | filter/sort params |
| **BookCard.jsx** | Display single book | book object | wishlist toggle |
| **AdminHomePage.jsx** | Admin dashboard | admin data | - |
| **AdminBooksPage.jsx** | Manage books | books | add/edit/delete |
| **Navbar.jsx** | Navigation | - | - |

---

## 8. DATA FLOW SUMMARY

```
API Response (JSON)
    ↓
App.jsx (useState)
    ↓
Page Component (Props)
    ↓
Child Component (Props)
    ↓
Display in Browser
    ↓
User Interaction
    ↓
Send to API (POST/PUT/DELETE)
    ↓
Database Updated
    ↓
Refresh Component
```

---

## 9. EXAMPLE: BOOK CARD PROPS

```javascript
// What BookCard receives:
{
  book: {
    id: 1,
    name: "The Art of Being Alone",
    author: "Renuka Gavrani",
    desc: "Loneliness Was My Cage, Solitude Was My Strength",
    edition: "1st Edition",
    count: 5,
    image: "/static/images/books/book1.jpg"
  },
  isWishlisted: false,
  onWishlistToggle: (bookId) => { ... },
  onReserve: (bookId) => { ... },
  isLoggedIn: true,
  index: 0
}
```

---

## 10. QUICK REFERENCE

**To add a new feature:**

1. **Backend**: Create API endpoint in `routes/`
2. **Controller**: Add logic in `Controllers/`
3. **Frontend**: Fetch in `App.jsx` or component
4. **State**: Store in `useState`
5. **Page**: Pass via props
6. **Component**: Display data

This ensures clean separation of concerns and maintainable code!
