import { createContext, useContext, useState, useCallback } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [auth, setAuth] = useState({ loggedIn: false })
  const [loading, setLoading] = useState(false)

  const signIn = async (email, password) => {
    setLoading(true)
    try {
      const data = await authApi.signIn(email, password)
      setUser(data.user)
      setAuth({ loggedIn: true })
      return data.user
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (name, email, password) => {
    setLoading(true)
    try {
      await authApi.signUp(name, email, password)
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      await authApi.signOut()
      setUser(null)
      setAuth({ loggedIn: false })
    } catch (error) {
      throw error
    }
  }

  const loadUser = useCallback(async () => {
    try {
      const data = await authApi.getCurrentUser()
      if (data?.user) {
        setUser(data.user)
        setAuth({ loggedIn: true })
      }
    } catch (error) {
      console.error('Failed to load user:', error)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        auth,
        loading,
        signIn,
        signUp,
        signOut,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
