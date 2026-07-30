const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const defaultFetchOptions = {
  credentials: 'include',
}

function apiFetch(path, options = {}) {
  return fetch(`${API_BASE}${path}`, { ...defaultFetchOptions, ...options })
}

// Book API
export const bookApi = {
  getAll: async () => {
    const res = await apiFetch('/api/books')
    if (!res.ok) throw new Error('Failed to load books')
    return await res.json()
  },

  getById: async (id) => {
    const res = await apiFetch(`/api/books/${id}`)
    if (!res.ok) throw new Error('Failed to load book')
    return await res.json()
  },

  reserve: async (bookId) => {
    const res = await apiFetch(`/api/books/${bookId}/reserve`, { method: 'POST' })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Reservation failed')
    }
    return await res.json()
  },

  getWishlist: async () => {
    const res = await apiFetch('/api/user/wishlist')
    if (!res.ok) throw new Error('Failed to load wishlist')
    return await res.json()
  },

  addToWishlist: async (bookId) => {
    const res = await apiFetch(`/api/user/wishlist/${bookId}`, { method: 'POST' })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Failed to add to wishlist')
    }
    return await res.json()
  },

  removeFromWishlist: async (bookId) => {
    const res = await apiFetch(`/api/user/wishlist/${bookId}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to remove from wishlist')
    return await res.json()
  },
}

// User Auth API
export const authApi = {
  signIn: async (email, password) => {
    const res = await apiFetch('/api/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Sign in failed')
    }
    return await res.json()
  },

  signUp: async (name, email, password) => {
    const res = await apiFetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Sign up failed')
    }
    return await res.json()
  },

  signOut: async () => {
    const res = await apiFetch('/api/signout', { method: 'POST' })
    if (!res.ok) throw new Error('Sign out failed')
    return await res.json()
  },

  getCurrentUser: async () => {
    const res = await apiFetch('/api/user')
    if (!res.ok) throw new Error('Failed to get user')
    return await res.json()
  },

  getUserBooks: async () => {
    const res = await apiFetch('/api/user/books')
    if (!res.ok) throw new Error('Failed to get user books')
    return await res.json()
  },
}

// Admin Auth API
export const adminApi = {
  signIn: async (email, password) => {
    const res = await apiFetch('/api/admin/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Admin sign in failed')
    }
    return await res.json()
  },

  signOut: async () => {
    const res = await apiFetch('/api/admin/signout', { method: 'POST' })
    if (!res.ok) throw new Error('Admin sign out failed')
    return await res.json()
  },

  getCurrentAdmin: async () => {
    const res = await apiFetch('/api/admin/user')
    if (!res.ok) throw new Error('Failed to get admin user')
    return await res.json()
  },

  getUsers: async () => {
    const res = await apiFetch('/api/admin/users')
    if (!res.ok) throw new Error('Failed to load admin users')
    return await res.json()
  },

  deleteUser: async (userId) => {
    const res = await apiFetch(`/api/admin/users/${userId}`, { method: 'DELETE' })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Failed to delete user')
    }
    return await res.json()
  },

  getBooks: async () => {
    const res = await apiFetch('/api/admin/books')
    if (!res.ok) throw new Error('Failed to load admin books')
    return await res.json()
  },

  createBook: async (book) => {
    console.log('Creating book with data:', book)
    const res = await apiFetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      console.error('Create book error:', error)
      throw new Error(error.error || 'Failed to create book')
    }
    return await res.json()
  },

  updateBook: async (bookId, book) => {
    const res = await apiFetch(`/api/admin/books/${bookId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Failed to update book')
    }
    return await res.json()
  },

  deleteBook: async (bookId) => {
    const res = await apiFetch(`/api/admin/books/${bookId}`, { method: 'DELETE' })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error.error || 'Failed to delete book')
    }
    return await res.json()
  },
}
