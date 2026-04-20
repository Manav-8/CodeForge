import { useCallback, useEffect, useMemo, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import { useAuth } from '../hooks/useAuth'
import {
  createNote,
  deleteNote,
  listenToNotes,
  updateNote,
} from '../services/noteService'
import { shortDate } from '../utils/formatters'

const emptyForm = { title: '', tag: 'General', body: '' }

function Notes() {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Loading notes...')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user?.uid) return undefined

    const unsubscribe = listenToNotes(
      user.uid,
      (items) => {
        setNotes(items)
        setStatus('')
      },
      (error) => setStatus(error.message),
    )

    return unsubscribe
  }, [user?.uid])

  const filteredNotes = useMemo(() => {
    const query = search.toLowerCase()
    return notes.filter((note) =>
      `${note.title} ${note.tag} ${note.body}`.toLowerCase().includes(query),
    )
  }, [notes, search])

  const resetForm = useCallback(() => {
    setForm(emptyForm)
    setEditingId(null)
  }, [])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setStatus('')

    try {
      if (editingId) {
        await updateNote(editingId, form)
        setStatus('Note updated.')
      } else {
        await createNote(user.uid, form)
        setStatus('Note created.')
      }
      resetForm()
    } catch (error) {
      setStatus(error.message)
    } finally {
      setSaving(false)
    }
  }

  function startEdit(note) {
    setEditingId(note.id)
    setForm({
      title: note.title,
      tag: note.tag,
      body: note.body,
    })
  }

  async function removeNote(noteId) {
    const confirmed = window.confirm('Delete this note?')
    if (!confirmed) return

    try {
      await deleteNote(noteId)
      setStatus('Note deleted.')
      if (editingId === noteId) resetForm()
    } catch (error) {
      setStatus(error.message)
    }
  }

  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Firestore CRUD" title="Notes">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search notes"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
        />
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-950">
            {editingId ? 'Update note' : 'Create note'}
          </h3>
          <div className="mt-4 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Title</span>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Tag</span>
              <select
                name="tag"
                value={form.tag}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
              >
                <option>General</option>
                <option>OS</option>
                <option>DBMS</option>
                <option>CN</option>
                <option>OOP</option>
                <option>Interview</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Note</span>
              <textarea
                name="body"
                value={form.body}
                onChange={handleChange}
                required
                rows="7"
                className="mt-1 w-full resize-none rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
              />
            </label>
          </div>
          <div className="mt-5 flex gap-2">
            <button
              disabled={saving}
              className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>
            )}
          </div>
          {status && <p className="mt-4 text-sm text-gray-500">{status}</p>}
        </form>

        <section className="space-y-3">
          {filteredNotes.length === 0 ? (
            <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
              No notes yet. Add the first one from the form.
            </div>
          ) : (
            filteredNotes.map((note) => (
              <article
                key={note.id}
                className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                        {note.tag}
                      </span>
                      <span className="text-xs text-gray-500">
                        {shortDate(note.updatedAt)}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-gray-950">
                      {note.title}
                    </h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                      {note.body}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(note)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => removeNote(note.id)}
                      className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  )
}

export default Notes
