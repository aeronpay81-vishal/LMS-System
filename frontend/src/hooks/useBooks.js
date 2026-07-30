import { useEffect, useState, useCallback } from 'react'
import { bookApi, authApi } from '../services/api'
import { useApp } from '../context/AppContext'

export const useBooks = () => {
  const { books, setBooks, reservedBookIds, setReservedBookIds, clearReservedBooks, wishlistIds, setWishlistIds, clearWishlist } = useApp()
  const [search, setSearch] = useState('')

  useEffect(() => {
    bookApi.getAll()
      .then(setBooks)
      .catch((e) => console.error('Failed to load books:', e))
  }, [])

  const loadUserBooks = useCallback(async () => {
    try {
      const [reserved, wishlist] = await Promise.all([
        authApi.getUserBooks(),
        bookApi.getWishlist(),
      ])
      setReservedBookIds((reserved.books || []).map((b) => Number(b.id)))
      setWishlistIds((wishlist.wishlist || []).map((b) => Number(b.id)))
    } catch (error) {
      console.error('Failed to load user books:', error)
    }
  }, [setReservedBookIds, setWishlistIds])

  const reserveBook = async (bookId) => {
    const numericId = Number(bookId)
    await bookApi.reserve(numericId)
    const [updatedBooks, reserved] = await Promise.all([
      bookApi.getAll(),
      authApi.getUserBooks()
    ])
    setBooks(updatedBooks)
    setReservedBookIds((reserved.books || []).map((b) => Number(b.id)))
  }

  const toggleWishlist = async (bookId) => {
    const numericId = Number(bookId)
    try {
      if (wishlistIds.includes(numericId)) {
        await bookApi.removeFromWishlist(numericId)
        setWishlistIds((prev) => prev.filter((id) => id !== numericId))
      } else {
        await bookApi.addToWishlist(numericId)
        setWishlistIds((prev) => [...prev, numericId])
      }
    } catch (error) {
      console.error('Wishlist error:', error)
      throw error
    }
  }

  return {
    books,
    search,
    setSearch,
    reservedBookIds,
    wishlistIds,
    loadUserBooks,
    reserveBook,
    toggleWishlist,
    clearReservedBooks,
    clearWishlist,
  }
}