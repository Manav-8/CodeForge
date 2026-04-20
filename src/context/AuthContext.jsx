import { useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../services/firebase'
import { AuthContext } from './authContextValue'

const googleProvider = new GoogleAuthProvider()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return undefined
    }

    // Check for redirect result from Google sign-in
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          setUser(result.user)
        }
      })
      .catch(() => {
        // Ignore redirect errors
      })

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  async function signup(name, email, password) {
    if (!auth) throw new Error('Firebase is not configured yet.')
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName: name })
    setUser({ ...credential.user, displayName: name })
    return credential.user
  }

  function login(email, password) {
    if (!auth) throw new Error('Firebase is not configured yet.')
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    if (!auth) throw new Error('Firebase is not configured yet.')
    return signInWithRedirect(auth, googleProvider)
  }

  function logout() {
    if (!auth) return Promise.resolve()
    return signOut(auth)
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      signup,
      loginWithGoogle,
      logout,
      isFirebaseConfigured,
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
