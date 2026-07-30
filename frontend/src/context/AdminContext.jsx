import { createContext, useContext, useState, useCallback } from 'react'
import { adminApi } from '../services/api'

const AdminContext = createContext(null)

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null)
  const [adminAuth, setAdminAuth] = useState({ loggedIn: false })
  const [adminUsers, setAdminUsers] = useState([])
  const [adminBooks, setAdminBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const signIn = async (email, password) => {
    setLoading(true)
    try {
      const data = await adminApi.signIn(email, password)
      setAdmin(data.admin)
      setAdminAuth({ loggedIn: true })
      return data.admin
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      await adminApi.signOut()
      setAdmin(null)
      setAdminAuth({ loggedIn: false })
      setAdminUsers([])
      setAdminBooks([])
    } catch (error) {
      throw error
    }
  }

  const loadAdmin = useCallback(async () => {
    try {
      const data = await adminApi.getCurrentAdmin()
      if (data?.admin) {
        setAdmin(data.admin)
        setAdminAuth({ loggedIn: true })
      }
    } catch (error) {
      console.error('Failed to load admin:', error)
    }
  }, [])

  const loadAdminData = useCallback(async () => {
    if (!adminAuth.loggedIn) {
      setAdminUsers([])
      setAdminBooks([])
      return
    }

    setLoading(true)
    setError(null)

    try {
      const [usersData, booksData] = await Promise.all([adminApi.getUsers(), adminApi.getBooks()])
      setAdminUsers(usersData.users || [])
      setAdminBooks(booksData.books || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }, [adminAuth.loggedIn])

  const deleteUser = async (userId) => {
    try {
      await adminApi.deleteUser(userId)
      setAdminUsers((prev) => prev.filter((user) => user.id !== userId))
    } catch (error) {
      throw error
    }
  }

  const createBook = async (book) => {
    try {
      const newBook = await adminApi.createBook(book)
      setAdminBooks((prev) => [...prev, newBook])
      return newBook
    } catch (error) {
      throw error
    }
  }

  const updateBook = async (bookId, book) => {
    try {
      const updatedBook = await adminApi.updateBook(bookId, book)
      setAdminBooks((prev) => prev.map((item) => (item.id === bookId ? updatedBook : item)))
      return updatedBook
    } catch (error) {
      throw error
    }
  }

  const deleteBook = async (bookId) => {
    try {
      await adminApi.deleteBook(bookId)
      setAdminBooks((prev) => prev.filter((book) => book.id !== bookId))
    } catch (error) {
      throw error
    }
  }

  return (
    <AdminContext.Provider
      value={{
        admin,
        adminAuth,
        adminUsers,
        adminBooks,
        loading,
        error,
        signIn,
        signOut,
        loadAdmin,
        loadAdminData,
        deleteUser,
        createBook,
        updateBook,
        deleteBook,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
