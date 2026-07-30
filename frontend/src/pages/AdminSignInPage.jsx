import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'

function AdminSignInPage({ onAdminSignInSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { signIn, loading } = useAdmin()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    try {
      const admin = await signIn(email, password)
      if (admin) {
        await onAdminSignInSuccess(admin)
        navigate('/admin')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="mx-auto flex max-w-xl flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Admin access</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Sign in as admin</h1>
      <p className="mt-2 text-sm text-slate-600">Use your admin email and password to manage the library.</p>
      {error ? <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="admin@library.com" type="email" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Password" />
        </div>
        <button disabled={loading} className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </section>
  )
}

export default AdminSignInPage
