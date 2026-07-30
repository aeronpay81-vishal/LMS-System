import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Sparkles, BookOpen, Users, ShieldCheck, ArrowRight } from 'lucide-react'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
}

const cardItem = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
}

function BookCard({ book, index }) {
  return (
    <motion.div variants={cardItem} layout>
      <Link
        to="/books"
        className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-amber-100"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-amber-50/0 via-amber-50/0 to-amber-100/0 group-hover:from-amber-50/60 group-hover:to-amber-100/40"
          transition={{ duration: 0.3 }}
        />
        <div className="relative space-y-3">
          <div className="relative h-40 w-full overflow-hidden rounded-lg">
            {book.image ? (
              <img
                src={book.image}
                alt={book.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => { e.currentTarget.style.opacity = '0' }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400">
                <span className="text-3xl font-semibold text-white/90">{book.name?.charAt(0)}</span>
              </div>
            )}
            <div className="absolute left-2 top-2 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              #{index + 1}
            </div>
          </div>
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900 transition-colors group-hover:text-amber-600">
            {book.name}
          </h3>
          <p className="line-clamp-1 text-sm text-slate-600">{book.author}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-medium text-slate-500">{book.edition}</span>
            {book.count > 0 && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                {book.count} available
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function HomePage({ search, setSearch, books }) {
  const filtered = useMemo(() => {
    if (!search || search.trim() === '') return books
    const query = search.toLowerCase().trim()
    return books.filter((book) =>
      book.name?.toLowerCase().includes(query) ||
      book.author?.toLowerCase().includes(query)
    )
  }, [books, search])

  const hasResults = filtered.length > 0
  const isSearching = Boolean(search && search.trim() !== '')

  return (
    <section className="space-y-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr] lg:p-10"
      >
        <div className="space-y-6">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Welcome to LibraryHub
          </motion.span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Manage books, discover reads, and keep your library organized.
          </h1>
          <p className="max-w-xl text-lg text-slate-600">
            A modern library management experience for students, staff, and administrators. Search books, reserve copies, and explore your favorite titles with ease.
          </p>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Search books</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 transition-shadow focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="Search by title or author..."
                />
              </div>
              <AnimatePresence>
                {search && (
                  <motion.button
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    onClick={() => setSearch('')}
                    className="flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-200 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-300"
                  >
                    <X className="h-4 w-4" />
                    Clear
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Library overview</p>
          <h2 className="mt-3 text-2xl font-semibold">Popular picks this week</h2>
          <div className="mt-6 space-y-4">
            {books.slice(0, 3).map((book, i) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.08, duration: 0.4 }}
                whileHover={{ x: 4 }}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur transition-colors hover:bg-white/15"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{book.name}</h3>
                    <p className="mt-1 text-sm text-slate-300">{book.author}</p>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    {book.count} available
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Search results / default content */}
      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div
            key="search-results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-slate-900">
                {hasResults ? `Search results for "${search}" (${filtered.length})` : 'No results found'}
              </h2>
              <button
                onClick={() => setSearch('')}
                className="text-sm font-medium text-amber-600 transition hover:text-amber-700"
              >
                Clear search
              </button>
            </div>

            {hasResults ? (
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-slate-200 bg-white p-10 text-center"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                  <BookOpen className="h-6 w-6 text-amber-600" />
                </div>
                <p className="text-slate-600">No books found matching &quot;{search}&quot;</p>
                <button
                  onClick={() => setSearch('')}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-amber-600 transition hover:text-amber-700"
                >
                  View all books <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="default-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-10"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { icon: Search, title: 'Fast search', copy: 'Find titles instantly by name, author, or category.' },
                { icon: BookOpen, title: 'Easy reservations', copy: 'Reserve books quickly and manage your personal reading list.' },
                { icon: ShieldCheck, title: 'Admin control', copy: 'Keep the catalog updated with a clean and modern management flow.' },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.35 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
                    <feature.icon className="h-4.5 w-4.5 text-amber-600" />
                  </div>
                  <p className="text-sm font-semibold text-amber-600">{feature.title}</p>
                  <p className="mt-2 text-sm text-slate-600">{feature.copy}</p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
                  <Users className="h-5 w-5 text-slate-400" />
                  All Books ({books.length})
                </h2>
                <Link to="/books" className="group flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700">
                  View all
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {books.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default HomePage