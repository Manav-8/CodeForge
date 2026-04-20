import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import { useAuth } from '../hooks/useAuth'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const { login, loginWithGoogle, isFirebaseConfigured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await login(form.email, form.password)
      navigate(location.state?.from?.pathname || '/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleGoogleLogin() {
    setError('')
    setSaving(true)
    try {
      await loginWithGoogle()
      navigate(location.state?.from?.pathname || '/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Login to continue your placement prep streak."
    >
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {!isFirebaseConfigured && (
          <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-800">
            Firebase is not configured yet. Create a root `.env` file from
            `.env.example`, add your Firebase web app values, then restart the
            dev server.
          </div>
        )}
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
          />
        </label>
        {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button
          disabled={saving || !isFirebaseConfigured}
          className="w-full rounded-lg bg-orange-500 px-4 py-2.5 font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
        >
          {saving ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="mt-4">
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={saving || !isFirebaseConfigured}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-semibold text-gray-800 hover:bg-gray-50 disabled:opacity-60"
        >
          Continue with Google
        </button>
      </div>
      <p className="mt-5 text-center text-sm text-gray-600">
        New here?{' '}
        <Link to="/signup" className="font-semibold text-blue-700">
          Create an account
        </Link>
      </p>
    </AuthShell>
  )
}

export default Login
