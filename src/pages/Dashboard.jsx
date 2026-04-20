import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import StatCard from '../components/StatCard'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { getFirstName } from '../utils/formatters'

const starterTopics = ['Code reading basics', 'OS revision', 'Debugging flow']

function Dashboard() {
  const { user } = useAuth()
  const { progress } = useProgress()

  const stats = [
    {
      label: 'Reading accuracy',
      value: `${progress.readingAccuracy}%`,
      hint: `${progress.readingSolved} reading cards solved`,
    },
    {
      label: 'Debug wins',
      value: progress.debugWins,
      hint: 'bugs fixed by this account',
    },
    {
      label: 'Topics revised',
      value: progress.completedTopics.length,
      hint: 'fundamentals marked done',
    },
    {
      label: 'Solved today',
      value: progress.solvedToday,
      hint: 'active practice items',
    },
  ]

  const needsRevision =
    progress.completedTopics.length > 0
      ? progress.completedTopics.slice(-3).map((topic) => `Revisit ${topic}`)
      : starterTopics

  const recommendedChallenge =
    progress.readingSolved === 0
      ? 'Start with one code reading card to build your baseline.'
      : progress.debugWins === 0
        ? 'Try one Debug Arena problem after your next reading card.'
        : progress.completedTopics.length === 0
          ? 'Mark one fundamentals topic done after revision.'
          : 'Generate fresh questions from your weakest subject today.'

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-slate-950 p-6 text-white shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
          Today&apos;s plan
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">
              Start today&apos;s practice, {getFirstName(user)}.
            </h2>
            <p className="mt-2 max-w-2xl text-slate-300">
              Your progress is tied to this login, so each account gets its own
              clean dashboard and profile.
            </p>
          </div>
          <div className="rounded-lg bg-white px-5 py-4 text-slate-950">
            <p className="text-sm text-gray-500">Current streak</p>
            <p className="text-3xl font-semibold">{progress.streak} days</p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <SectionHeader eyebrow="Continue" title="Learning queue" />
          <div className="space-y-3">
            {[
              ['Code Reading', 'Predict closure output', '/code-reading'],
              ['Fundamentals', 'Revise deadlocks', '/fundamentals'],
              ['Debug Arena', 'Fix stale state bug', '/debug-arena'],
            ].map(([area, title, to]) => (
              <Link
                key={title}
                to={to}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 hover:border-orange-300"
              >
                <div>
                  <p className="text-sm text-gray-500">{area}</p>
                  <p className="font-semibold text-gray-950">{title}</p>
                </div>
                <span className="text-sm font-semibold text-orange-600">Start</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <SectionHeader eyebrow="Your queue" title="Suggested next steps" />
          <div className="flex flex-wrap gap-2">
            {needsRevision.map((topic) => (
              <span
                key={topic}
                className="rounded bg-gray-100 px-3 py-2 text-sm text-gray-700"
              >
                {topic}
              </span>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-blue-50 p-4">
            <p className="text-sm font-semibold text-blue-800">
              Recommended challenge
            </p>
            <p className="mt-1 text-sm text-blue-700">
              {recommendedChallenge}
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Dashboard
