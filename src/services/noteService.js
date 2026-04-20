import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from './firebase'

function getNotesCollection() {
  if (!db) throw new Error('Firebase is not configured yet.')
  return collection(db, 'notes')
}

export function listenToNotes(userId, callback, onError) {
  const notesCollection = getNotesCollection()
  const notesQuery = query(
    notesCollection,
    where('userId', '==', userId),
    orderBy('updatedAt', 'desc'),
  )

  return onSnapshot(
    notesQuery,
    (snapshot) => {
      const notes = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }))
      callback(notes)
    },
    onError,
  )
}

export function createNote(userId, note) {
  return addDoc(getNotesCollection(), {
    ...note,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export function updateNote(noteId, updates) {
  if (!db) throw new Error('Firebase is not configured yet.')
  return updateDoc(doc(db, 'notes', noteId), {
    ...updates,
    updatedAt: serverTimestamp(),
  })
}

export function deleteNote(noteId) {
  if (!db) throw new Error('Firebase is not configured yet.')
  return deleteDoc(doc(db, 'notes', noteId))
}
