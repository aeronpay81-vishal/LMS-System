import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAdmin } from '../context/AdminContext'

function SignInPage({ onSignInSuccess, onAdminSignInSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const { signIn, loading } = useAuth()
  const { signIn: adminSignIn, loading: adminLoading } = useAdmin()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    // Validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      setError('Invalid email format')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    try {
      if (isAdmin) {
        // Admin login
        const admin = await adminSignIn(email, password)
        if (admin) {
          await onAdminSignInSuccess(admin)
          navigate('/admin')
        }
      } else {
        // User login
        const user = await signIn(email, password)
        if (user) {
          await onSignInSuccess(user)
          navigate('/profile')
        }
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="mx-auto flex max-w-xl flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Member access</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Sign in to your account</h1>
      <p className="mt-2 text-sm text-slate-600">Access your reserved books and manage your library profile.</p>
      {error ? <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      
      {/* Role toggle */}
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsAdmin(false)}
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${!isAdmin ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          User
        </button>
        <button
          type="button"
          onClick={() => setIsAdmin(true)}
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${isAdmin ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          Admin
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
            placeholder="Enter your email"
            type="email"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
            placeholder="Password"
          />
        </div>
        <button disabled={loading || adminLoading} className="w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-600 disabled:opacity-50">
          {loading || adminLoading ? 'Signing in...' : isAdmin ? 'Sign in as Admin' : 'Sign in'}
        </button>
      </form>
      {!isAdmin && (
        <p className="mt-4 text-sm text-slate-600">
          Don't have an account? <Link className="text-amber-600" to="/signup">Create one</Link>.
        </p>
      )}
    </section>
  )
}

export default SignInPage
