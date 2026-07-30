import { Link } from 'react-router-dom'

function AdminHomePage({ admin, adminAuth, onSignOut }) {
  return (
    <section className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Admin dashboard</p>
          <h1 className="text-3xl font-semibold text-slate-900">Manage users and books</h1>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">Admin access</div>
      </div>
      {adminAuth.loggedIn ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Welcome, {admin?.email}</p>
          <p className="mt-2 text-sm text-slate-600">You are signed in as administrator.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link to="/admin/users" className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">Manage Users</Link>
            <Link to="/admin/books" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Manage Books</Link>
            <button onClick={onSignOut} className="rounded-xl bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Sign out</button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Admin sign in required</p>
          <p className="mt-2 text-sm text-slate-600">Please sign in before managing the library.</p>
          <Link to="/admin/signin" className="mt-4 inline-flex rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">
            Go to admin sign in
          </Link>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Users</p>
          <p className="mt-2 text-sm text-slate-600">Review registered members and their profiles.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Books</p>
          <p className="mt-2 text-sm text-slate-600">Add, edit, and manage the library catalog.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Reservations</p>
          <p className="mt-2 text-sm text-slate-600">Keep an eye on reserved and available books.</p>
        </div>
      </div>
    </section>
  )
}

export default AdminHomePage
