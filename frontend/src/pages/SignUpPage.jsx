import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignUpPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const { signUp, loading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    // Validation
    if (name.length < 2) {
      setError('Name must be at least 2 characters')
      return
    }
    if (name.length > 50) {
      setError('Name must be less than 50 characters')
      return
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      setError('Invalid email format')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (password.length > 100) {
      setError('Password must be less than 100 characters')
      return
    }

    try {
      await signUp(name, email, password)
      setSuccess('Account created successfully. Please sign in.')
      setName('')
      setEmail('')
      setPassword('')
      navigate('/signin')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="mx-auto flex max-w-xl flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Create an account</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Sign up for LibraryHub</h1>
      <p className="mt-2 text-sm text-slate-600">Register to reserve books and manage your profile.</p>
      {error ? <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      {success ? <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div> : null}
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Your name" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="name@domain.com" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Choose a password" />
        </div>
        <button disabled={loading} className="w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-600 disabled:opacity-50">
          {loading ? 'Creating account...' : 'Sign up'}
        </button>
      </form>
    </section>
  )
}

export default SignUpPage
                                                