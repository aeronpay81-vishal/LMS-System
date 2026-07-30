import { Link } from 'react-router-dom'

function AdminUsersPage({ adminAuth, users, loading, error, onDeleteUser }) {
  if (!adminAuth.loggedIn) {
    return (
      <section className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">Admin user control</h2>
        <p className="mt-4 text-sm text-slate-600">Please sign in as admin to manage registered users.</p>
        <Link to="/admin/signin" className="mt-4 inline-flex rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">Admin sign in</Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Manage users</p>
          <h1 className="text-3xl font-semibold text-slate-900">Registered members</h1>
        </div>
      </div>
      <div className="overflow-x-auto rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
        {loading ? (
          <p className="text-sm text-slate-600">Loading users...</p>
        ) : error ? (
          <p className="text-sm text-rose-600">{error}</p>
        ) : users.length === 0 ? (
          <p className="text-sm text-slate-600">No users found.</p>
        ) : (
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900">Name</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Email</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Books reserved</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 text-slate-700">{user.name}</td>
                  <td className="px-4 py-3 text-slate-700">{user.email}</td>
                  <td className="px-4 py-3 text-slate-700">{user.books_owned || 0}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => onDeleteUser(user.id)} className="rounded-xl bg-rose-500 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

export default AdminUsersPage
