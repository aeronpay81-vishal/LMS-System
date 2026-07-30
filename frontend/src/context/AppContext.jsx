import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [message, setMessage] = useState(null)
  const [books, setBooks] = useState([])
  const [search, setSearch] = useState('')
  const [reservedBookIds, setReservedBookIds] = useState([])
  const [wishlistIds, setWishlistIds] = useState([])

  const showMessage = (msg) => {
    setMessage(msg)
    setTimeout(() => setMessage(null), 5000)
  }

  const clearReservedBooks = () => setReservedBookIds([])
  const clearWishlist = () => setWishlistIds([])

  return (
    <AppContext.Provider
      value={{
        message,
        showMessage,
        books,
        setBooks,
        search,
        setSearch,
        reservedBookIds,
        setReservedBookIds,
        clearReservedBooks,
        wishlistIds,
        setWishlistIds,
        clearWishlist,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
