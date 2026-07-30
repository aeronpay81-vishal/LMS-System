import { useState } from 'react'

function BooksPage({ books, wishlistIds = [], toggleWishlist, isLoggedIn = false }) {
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('title')
  const [sortOrder, setSortOrder] = useState('asc')
  const [filterAvailable, setFilterAvailable] = useState(false)

  const processedBooks = [...books]
    .filter(book => !filterAvailable || book.count > 0)
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'title': comparison = a.name.localeCompare(b.name); break
        case 'author': comparison = a.author.localeCompare(b.author); break
        case 'edition': comparison = a.edition.localeCompare(b.edition); break
        case 'count': comparison = a.count - b.count; break
        default: comparison = 0
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Browse books</p>
            <h1 className="text-3xl font-semibold text-slate-900">All titles</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">{processedBooks.length} books</div>
            <div className="flex rounded-lg border border-slate-300">
              <button onClick={() => setViewMode('grid')} className={`px-3 py-2 text-sm font-medium ${viewMode === 'grid' ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Grid</button>
              <button onClick={() => setViewMode('list')} className={`px-3 py-2 text-sm font-medium ${viewMode === 'list' ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>List</button>
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value="title">Sort by Title</option>
              <option value="author">Sort by Author</option>
              <option value="edition">Sort by Edition</option>
              <option value="count">Sort by Count</option>
            </select>
            <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50">
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={filterAvailable} onChange={(e) => setFilterAvailable(e.target.checked)} className="rounded border-slate-300 text-amber-500 focus:ring-amber-400" />
              Available only
            </label>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {processedBooks.map((book) => {
            const bookId = Number(book.id)
            const isWishlisted = wishlistIds.includes(bookId)
            const isAvailable = book.count > 0
            
            return (
              <article key={`book-${book.id}`} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_20px_50px_-18px_rgba(15,23,42,0.25)]">
                {book.image ? (
                  <img src={book.image} alt={book.name} className="h-48 w-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextElementSibling.style.display = 'block' }} />
                ) : null}
                <div className={`h-32 bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 ${book.image ? 'hidden' : ''}`} />
                <div className="space-y-4 p-6">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{book.name}</h2>
                    <p className="mt-1 text-sm text-slate-600">By {book.author}</p>
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{book.desc}</p>
                  {isAvailable && (
                    <div className="flex items-center justify-between">
                      <span className="rounded-full px-3 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700">
                        {book.count} Available
                      </span>
                      {isLoggedIn && (
                        <button
                          onClick={() => toggleWishlist(bookId)}
                          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${isWishlisted ? 'bg-rose-500 text-white hover:bg-rose-600' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'}`}
                        >
                          {isWishlisted ? '♥ Wishlist' : '♡ Wishlist'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Book</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Author</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Edition</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Wishlist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {processedBooks.map((book) => {
                const bookId = Number(book.id)
                const isWishlisted = wishlistIds.includes(bookId)
                const isAvailable = book.count > 0
                
                return (
                  <tr key={`book-${book.id}`} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        {book.image ? (
                          <img src={book.image} alt={book.name} className="h-16 w-12 object-cover rounded-lg" onError={(e) => e.target.style.display = 'none'} />
                        ) : (
                          <div className="h-16 w-12 rounded-lg bg-gradient-to-br from-amber-400 to-orange-400" />
                        )}
                        <div>
                          <div className="font-semibold text-slate-900">{book.name}</div>
                          <div className="text-sm text-slate-600">{book.desc?.substring(0, 50)}...</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{book.author}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{book.edition}</td>
                    <td className="px-6 py-4">
                      {isAvailable ? (
                        <span className="rounded-full px-3 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700">
                          {book.count} Available
                        </span>
                      ) : null}
                    </td>
                    <td className="px-6 py-4">
                      {isAvailable && isLoggedIn && (
                        <button
                          onClick={() => toggleWishlist(bookId)}
                          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${isWishlisted ? 'bg-rose-500 text-white hover:bg-rose-600' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'}`}
                        >
                          {isWishlisted ? '♥ Wishlist' : '♡ Wishlist'}
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default BooksPage
