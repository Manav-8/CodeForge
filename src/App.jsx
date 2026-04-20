import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import PageLoader from './components/PageLoader.jsx'

const Login = lazy(() => import('./pages/Login.jsx'))
const Signup = lazy(() => import('./pages/Signup.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const CodeReading = lazy(() => import('./pages/CodeReading.jsx'))
const Fundamentals = lazy(() => import('./pages/Fundamentals.jsx'))
const DebugArena = lazy(() => import('./pages/DebugArena.jsx'))
const Notes = lazy(() => import('./pages/Notes.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/code-reading" element={<CodeReading />} />
          <Route path="/fundamentals" element={<Fundamentals />} />
          <Route path="/debug-arena" element={<DebugArena />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
