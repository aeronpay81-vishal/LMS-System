import { Link } from 'react-router-dom'
import { useState } from 'react'

function AdminBooksPage({ adminAuth, books, loading, error, onDeleteBook }) {
  const [searchType, setSearchType] = useState('all')
  const [searchKeyword, setSearchKeyword] = useState('')
  if (!adminAuth.loggedIn) {
    return (
      <section className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">Admin book control</h2>
        <p className="mt-4 text-sm text-slate-600">Sign in to manage the book catalog.</p>
        <Link to="/admin/signin" className="mt-4 inline-flex rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">Admin sign in</Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Manage books</p>
          <h1 className="text-3xl font-semibold text-slate-900">Library catalog</h1>
        </div>
        <Link to="/admin/books/add" className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">Add book</Link>
      </div>
      {/* Variation: Search with type selection */}
      <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <select 
            value={searchType} 
            onChange={(e) => setSearchType(e.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">All Fields</option>
            <option value="title">Title Only</option>
            <option value="author">Author Only</option>
          </select>
          <input
            type="text"
            placeholder="Search books..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
      </div>
      <div className="overflow-x-auto rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
        {loading ? (
          <p className="text-sm text-slate-600">Loading books...</p>
        ) : error ? (
          <p className="text-sm text-rose-600">{error}</p>
        ) : books.length === 0 ? (
          <p className="text-sm text-slate-600">No books found.</p>
        ) : (
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900">Image</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Title</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Author</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Edition</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Count</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="px-4 py-3">
                    {book.image ? (
                      <img 
                        src={book.image} 
                        alt={book.name} 
                        className="h-16 w-12 object-cover rounded-lg"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    ) : (
                      <div className="h-16 w-12 rounded-lg bg-slate-200 flex items-center justify-center">
                        <span className="text-xs text-slate-400">No img</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{book.name}</td>
                  <td className="px-4 py-3 text-slate-700">{book.author}</td>
                  <td className="px-4 py-3 text-slate-700">{book.edition}</td>
                  <td className="px-4 py-3 text-slate-700">{book.count}</td>
                  <td className="px-4 py-3 space-x-2">
                    <Link to={`/admin/books/edit/${book.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800">Edit</Link>
                    <button onClick={() => onDeleteBook(book.id)} className="rounded-xl bg-rose-500 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-600">Delete</button>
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

export default AdminBooksPage
