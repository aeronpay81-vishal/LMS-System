import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function AdminBookFormPage({ adminAuth, books, onSubmit }) {
  const params = useParams()
  const bookId = params.id ? Number(params.id) : null
  const existingBook = books?.find((book) => book.id === bookId) || {}
  const isEdit = Boolean(bookId)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [author, setAuthor] = useState('')
  const [edition, setEdition] = useState('')
  const [count, setCount] = useState(0)
  const [availability, setAvailability] = useState(1)
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const initializedRef = useRef(false)

  useEffect(() => {
    if (isEdit && existingBook && existingBook.id) {
      // Load existing book data when editing
      setName(existingBook.name || '')
      setDesc(existingBook.desc || '')
      setAuthor(existingBook.author || '')
      setEdition(existingBook.edition || '')
      setCount(existingBook.count || 0)
      setAvailability(existingBook.availability ?? 1)
      setImage(existingBook.image || '')
      initializedRef.current = true
    } else if (!isEdit && !initializedRef.current) {
      // Reset form only once when adding a new book
      setName('')
      setDesc('')
      setAuthor('')
      setEdition('')
      setCount(0)
      setAvailability(1)
      setImage('')
      setError(null)
      initializedRef.current = true
    }
  }, [isEdit, existingBook])

  if (!adminAuth.loggedIn) {
    return (
      <section className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">Admin book form</h2>
        <p className="mt-4 text-sm text-slate-600">Please sign in to manage books.</p>
        <Link to="/admin/signin" className="mt-4 inline-flex rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600">Admin sign in</Link>
      </section>
    )
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    // Validation
    if (!name || name.trim().length < 2) {
      setError('Title must be at least 2 characters')
      setLoading(false)
      return
    }
    if (name.length > 200) {
      setError('Title must be less than 200 characters')
      setLoading(false)
      return
    }
    if (!author || author.trim().length < 2) {
      setError('Author must be at least 2 characters')
      setLoading(false)
      return
    }
    if (author.length > 100) {
      setError('Author must be less than 100 characters')
      setLoading(false)
      return
    }
    if (count < 0) {
      setError('Copies must be a positive number')
      setLoading(false)
      return
    }
    if (count > 1000) {
      setError('Copies must be less than 1000')
      setLoading(false)
      return
    }
    if (desc && desc.length > 2000) {
      setError('Description must be less than 2000 characters')
      setLoading(false)
      return
    }

    // Validate image URL if provided
    if (image && !image.startsWith('http://') && !image.startsWith('https://')) {
      setError('Image must be a valid URL starting with http:// or https://')
      setLoading(false)
      return
    }

    const data = { name, desc, author, edition, count, availability, image }
    
    try {
      const success = await onSubmit(bookId, data)
      if (success) {
        navigate('/admin/books')
      } else {
        setError('Failed to save book. Please check all fields.')
      }
    } catch (err) {
      setError(err.message || 'Failed to save book. Please check all fields.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">{isEdit ? 'Edit book' : 'Add book'}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{isEdit ? 'Update library entry' : 'Create a new book'}</h1>
      </div>
      {error ? <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-700">{error}</div> : null}
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Author</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Edition</label>
          <input value={edition} onChange={(e) => setEdition(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Copies available</label>
          <input type="number" value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" rows={5} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Image URL (optional)</label>
          <input 
            value={image} 
            onChange={(e) => setImage(e.target.value)} 
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400" 
            placeholder="https://example.com/book-cover.jpg"
          />
          {image && (
            <div className="mt-2">
              <img src={image} alt="Book cover preview" className="h-32 w-auto rounded-lg border border-slate-200" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Availability</label>
            <select value={availability} onChange={(e) => setAvailability(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value={1}>Visible</option>
              <option value={0}>Hidden</option>
            </select>
          </div>
          <div className="flex items-end justify-end">
            <button type="submit" disabled={loading} className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50">
              {loading ? 'Saving...' : isEdit ? 'Update book' : 'Add book'}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}

export default AdminBookFormPage
