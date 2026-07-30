import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import { AppProvider } from './context/AppContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AdminProvider, useAdmin } from './context/AdminContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { useBooks } from './hooks/useBooks'
import { useMessage } from './hooks/useMessage'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import ProfilePage from './pages/ProfilePage'
import AdminHomePage from './pages/AdminHomePage'
import AdminUsersPage from './pages/AdminUsersPage'
import AdminBooksPage from './pages/AdminBooksPage'
import AdminBookFormPage from './pages/AdminBookFormPage'
import AdminSignInPage from './pages/AdminSignInPage'

function AppContent() {
  const { user, auth, signIn, signOut, loadUser } = useAuth()
  const { admin, adminAuth, adminUsers, adminBooks, loading, error, signIn: adminSignIn, signOut: adminSignOut, loadAdmin, loadAdminData, deleteUser, createBook, updateBook, deleteBook } = useAdmin()
  const { books, search, setSearch, reservedBookIds, wishlistIds, loadUserBooks, reserveBook, toggleWishlist, clearReservedBooks, clearWishlist } = useBooks()
  const { showMessage } = useMessage()
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    Promise.all([loadUser(), loadAdmin()])
  }, [loadUser, loadAdmin])

  useEffect(() => {
    if (auth.loggedIn) {
      loadUserBooks()
    }
  }, [auth.loggedIn, loadUserBooks])

  useEffect(() => {
    if (adminAuth.loggedIn) {
      loadAdminData()
    }
  }, [adminAuth.loggedIn, loadAdminData])

  const handleSignInSuccess = async (signedInUser) => {
    try {
      showMessage('Signed in successfully')
      await loadUserBooks()
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      clearReservedBooks()
      clearWishlist()
      showMessage('You have been signed out')
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleAdminSignInSuccess = async (signedInAdmin) => {
    showMessage('Admin signed in successfully')
    setTimeout(loadAdminData, 0)
  }

  const handleAdminSignOut = async () => {
    try {
      await adminSignOut()
      showMessage('Admin signed out successfully')
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleReserveBook = async (bookId) => {
    try {
      await reserveBook(bookId)
      showMessage('Book reserved successfully')
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleToggleWishlist = async (bookId) => {
    if (!auth.loggedIn) {
      showMessage('Please sign in to use wishlist')
      return
    }
    try {
      await toggleWishlist(bookId)
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleDeleteUser = async (userId) => {
    try {
      await deleteUser(userId)
      showMessage('User deleted successfully')
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleDeleteBook = async (bookId) => {
    try {
      await deleteBook(bookId)
      showMessage('Book deleted successfully')
    } catch (error) {
      showMessage(error.message)
    }
  }

  const handleCreateBook = async (bookId, book) => {
    try {
      await createBook(book)
      showMessage('Book added successfully')
      return true
    } catch (error) {
      showMessage(error.message)
      return false
    }
  }

  const handleUpdateBook = async (bookId, book) => {
    try {
      await updateBook(bookId, book)
      showMessage('Book updated successfully')
      return true
    } catch (error) {
      showMessage(error.message)
      return false
    }
  }

  return (
    <BrowserRouter>
      <div className={`min-h-screen ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.12),_transparent_35%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-800'}`}>
        <header className={`border-b ${isDark ? 'border-slate-700 bg-slate-800' : 'border-slate-200/70 bg-white/80'} backdrop-blur-xl`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <Link to="/" className={`flex items-center gap-3 text-xl font-semibold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-lg font-bold text-white shadow-lg shadow-amber-200">L</span>
              LibraryHub
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium">
              <NavLink to="/" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                Home
              </NavLink>
              <NavLink to="/books" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                Books
              </NavLink>
              {/* Fixed: previously only checked !auth.loggedIn, so Sign Up/Sign In
                  still showed up while an admin was logged in. Now hidden whenever
                  EITHER a user or an admin session is active. */}
              {!auth.loggedIn && !adminAuth.loggedIn && (
                <>
                  <NavLink to="/signup" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                    Sign Up
                  </NavLink>
                  <NavLink to="/signin" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                    Sign In
                  </NavLink>
                </>
              )}
              {auth.loggedIn && (
                <>
                  <NavLink to="/profile" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                    Profile
                  </NavLink>
                  <button onClick={handleSignOut} className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-600">
                    Logout
                  </button>
                </>
              )}
              {adminAuth.loggedIn && (
                <>
                  <NavLink to="/admin" className={({ isActive }) => `transition ${isActive ? 'text-amber-600' : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                    Admin Dashboard
                  </NavLink>
                  <button onClick={handleAdminSignOut} className="rounded-xl bg-slate-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-600">
                    Admin Logout
                  </button>
                </>
              )}
              <button onClick={toggleTheme} className={`rounded-xl px-3 py-2 text-sm font-medium transition ${isDark ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {isDark ? '☀️' : '🌙'}
              </button>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 py-10">
          <Routes>
            {/* Public routes - accessible to everyone */}
            <Route path="/" element={<HomePage search={search} setSearch={setSearch} books={books} />} />
            <Route path="/books" element={<BooksPage books={books} reservedBookIds={reservedBookIds} wishlistIds={wishlistIds} toggleWishlist={handleToggleWishlist} isLoggedIn={auth.loggedIn} />} />
            
            {/* User authentication routes - single login page for both user and admin */}
            <Route path="/signin" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
            <Route path="/signup" element={<SignUpPage />} />
            
            {/* User protected routes - only accessible when logged in as user */}
            {auth.loggedIn && !adminAuth.loggedIn && (
              <>
                <Route path="/profile" element={<ProfilePage user={user} books={books.filter((book) => reservedBookIds.includes(Number(book.id)))} wishlistBooks={books.filter((book) => wishlistIds.includes(Number(book.id)))} toggleWishlist={handleToggleWishlist} />} />
              </>
            )}
            
            {/* Admin routes - only accessible when logged in as admin */}
            {adminAuth.loggedIn && (
              <>
                <Route path="/admin" element={<AdminHomePage admin={admin} adminAuth={adminAuth} onSignOut={handleAdminSignOut} />} />
                <Route path="/admin/users" element={<AdminUsersPage adminAuth={adminAuth} users={adminUsers} loading={loading} error={error} onDeleteUser={handleDeleteUser} />} />
                <Route path="/admin/books" element={<AdminBooksPage adminAuth={adminAuth} books={adminBooks} loading={loading} error={error} onDeleteBook={handleDeleteBook} />} />
                <Route path="/admin/books/add" element={<AdminBookFormPage adminAuth={adminAuth} onSubmit={handleCreateBook} />} />
                <Route path="/admin/books/edit/:id" element={<AdminBookFormPage adminAuth={adminAuth} books={adminBooks} onSubmit={handleUpdateBook} />} />
              </>
            )}
            
            {/* Admin routes redirect to signin if not logged in */}
            {!adminAuth.loggedIn && (
              <>
                <Route path="/admin" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
                <Route path="/admin/users" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
                <Route path="/admin/books" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
                <Route path="/admin/books/add" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
                <Route path="/admin/books/edit/:id" element={<SignInPage onSignInSuccess={handleSignInSuccess} onAdminSignInSuccess={handleAdminSignInSuccess} />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <AuthProvider>
          <AdminProvider>
            <AppContent />
          </AdminProvider>
        </AuthProvider>
      </ThemeProvider>
    </AppProvider>
  )
}

export default App