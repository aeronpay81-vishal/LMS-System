function ProfilePage({ user, books, wishlistBooks = [], toggleWishlist }) {
  if (!user) {
    return (
      <section className="mx-auto max-w-xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">Profile</h2>
        <p className="mt-4 text-sm text-slate-600">You are not signed in. Please sign in to view your profile and reservations.</p>
      </section>
    )
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-xl font-semibold text-amber-700">{user.name.charAt(0)}</div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{user.name}</h2>
            <p className="text-sm text-slate-600">{user.email}</p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-600">{user.bio || 'No profile bio available.'}</p>
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Joined {user.createdAt || 'recently'}</div>
      </div>

      <div className="space-y-6">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
          <h2 className="text-2xl font-semibold text-slate-900">Reserved books</h2>
          <div className="mt-6 space-y-4">
            {books.length > 0 ? books.map((book) => (
              <div key={book.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-900">{book.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{book.author}</p>
              </div>
            )) : <p className="text-sm text-slate-600">No books reserved yet.</p>}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
          <h2 className="text-2xl font-semibold text-slate-900">♡ Wishlist</h2>
          <div className="mt-6 space-y-4">
            {wishlistBooks.length > 0 ? wishlistBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <h3 className="font-semibold text-slate-900">{book.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{book.author}</p>
                  <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${book.count > 0 ? 'bg-emerald-100 text-emerald-700' : ''}`}>
                    {book.count > 0 ? `${book.count} copies available` : ''}
                  </span>
                </div>
                <button
                  onClick={() => toggleWishlist(book.id)}
                  className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-200 transition"
                  title="Remove from wishlist"
                >
                  ✕
                </button>
              </div>
            )) : <p className="text-sm text-slate-600">No books in wishlist yet.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProfilePage
