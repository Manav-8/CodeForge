import SectionHeader from '../components/SectionHeader'
import StatCard from '../components/StatCard'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { getFirstName } from '../utils/formatters'

function Profile() {
  const { user } = useAuth()
  const { progress, clearMyProgress } = useProgress()

  const profileStats = [
    { label: 'Current streak', value: progress.streak, hint: 'days active' },
    {
      label: 'Reading accuracy',
      value: `${progress.readingAccuracy}%`,
      hint: 'from practice cards',
    },
    { label: 'Debug wins', value: progress.debugWins, hint: 'bugs solved' },
  ]

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">
          Profile
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-gray-950">
          {getFirstName(user)}&apos;s progress
        </h2>
        <p className="mt-2 text-gray-600">{user?.email}</p>
        <button
          onClick={clearMyProgress}
          className="mt-5 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
        >
          Clear my progress
        </button>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {profileStats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <SectionHeader eyebrow="Completed" title="Topic progress" />
        {progress.completedTopics.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-500">
            No completed topics yet for this account.
          </div>
        ) : (
          <div className="space-y-3">
            {progress.completedTopics.map((topic) => (
              <div key={topic} className="rounded-lg bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{topic}</p>
                  <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                    done
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Profile
