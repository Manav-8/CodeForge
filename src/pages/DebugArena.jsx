import { useCallback, useEffect, useMemo, useState } from 'react'
import ChallengeCard from '../components/ChallengeCard'
import CodeBlock from '../components/CodeBlock'
import SectionHeader from '../components/SectionHeader'
import { debugChallenges } from '../data/mockData'
import { useProgress } from '../hooks/useProgress'
import { generateDebugChallenges, hasRemoteGenerator } from '../services/challengeApi'

const languageOptions = ['All', 'JavaScript', 'React', 'Python', 'Java', 'C++', 'SQL']
const difficultyOptions = ['All', 'Easy', 'Medium', 'Hard']

function DebugArena() {
  const [selectedLanguage, setSelectedLanguage] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium')
  const [generateCount, setGenerateCount] = useState(3)
  const [challenges, setChallenges] = useState(debugChallenges)
  const [openHints, setOpenHints] = useState({})
  const [openFixes, setOpenFixes] = useState({})
  const [generating, setGenerating] = useState(false)
  const [message, setMessage] = useState('')
  const [solvedCount, setSolvedCount] = useState(0)
  const { markDebugSolved } = useProgress()

  const dedupeStoredChallenges = useCallback((items) => {
    const seen = new Set()
    return items.filter((challenge) => {
      const key = challenge.buggyCode || challenge.fixedCode || challenge.title || challenge.id
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [])

  useEffect(() => {
    const stored = sessionStorage.getItem('debugArenaChallenges')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setChallenges(dedupeStoredChallenges(Array.isArray(parsed) ? parsed : []))
      } catch (e) {
        // ignore
      }
    }
  }, [dedupeStoredChallenges])

  const filteredChallenges = useMemo(() => {
    return challenges.filter((challenge) => {
      const matchesLanguage =
        selectedLanguage === 'All' || challenge.language === selectedLanguage
      const matchesDifficulty =
        selectedDifficulty === 'All' || challenge.level === selectedDifficulty
      return matchesLanguage && matchesDifficulty
    })
  }, [selectedDifficulty, selectedLanguage, challenges])

  const toggleHint = useCallback((challengeId) => {
    setOpenHints((current) => ({
      ...current,
      [challengeId]: !current[challengeId],
    }))
  }, [])

  const toggleFix = useCallback((challengeId) => {
    setOpenFixes((current) => ({
      ...current,
      [challengeId]: !current[challengeId],
    }))
  }, [])

  const removeChallenge = useCallback(
    (challengeId) => {
      setChallenges((current) => {
        const updated = current.filter((challenge) => challenge.id !== challengeId)
        sessionStorage.setItem('debugArenaChallenges', JSON.stringify(updated))
        return updated
      })
      setOpenHints((current) => {
        const next = { ...current }
        delete next[challengeId]
        return next
      })
      setOpenFixes((current) => {
        const next = { ...current }
        delete next[challengeId]
        return next
      })
      setSolvedCount((current) => current + 1)
      markDebugSolved()
      setMessage('Challenge solved and removed from the list.')
    },
    [markDebugSolved],
  )

  const solveAllVisible = useCallback(() => {
    const visibleIds = new Set(filteredChallenges.map((challenge) => challenge.id))
    if (visibleIds.size === 0) return

    setChallenges((current) => {
      const updated = current.filter((challenge) => !visibleIds.has(challenge.id))
      sessionStorage.setItem('debugArenaChallenges', JSON.stringify(updated))
      return updated
    })
    setOpenHints((current) => {
      const next = { ...current }
      visibleIds.forEach((id) => delete next[id])
      return next
    })
    setOpenFixes((current) => {
      const next = { ...current }
      visibleIds.forEach((id) => delete next[id])
      return next
    })
    setSolvedCount((current) => current + visibleIds.size)
    markDebugSolved(visibleIds.size)
    setMessage(`${visibleIds.size} challenges solved.`)
  }, [filteredChallenges, markDebugSolved])

  async function handleGenerateDebug() {
    setGenerating(true)
    setMessage('')

    try {
      const existingKeys = challenges.map((item) => item.buggyCode || item.fixedCode || item.title)
      const newChallenges = await generateDebugChallenges(
        selectedLanguage,
        selectedDifficulty,
        challenges.map((item) => item.title),
        Number(generateCount),
        existingKeys,
      )

      setChallenges((current) => {
        const seen = new Set(current.map((item) => item.buggyCode || item.fixedCode || item.title))
        const uniqueNew = newChallenges.filter((challenge) => {
          const key = challenge.buggyCode || challenge.fixedCode || challenge.title
          if (seen.has(key)) return false
          seen.add(key)
          return true
        })
        const updated = [...uniqueNew, ...current]
        sessionStorage.setItem('debugArenaChallenges', JSON.stringify(updated))
        return updated
      })
      setMessage(`${newChallenges.length} new challenges added.`)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Debugging" title="Debug Arena" />
      {!hasRemoteGenerator && (
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
          No external generator is configured. Set <code className="font-mono">VITE_OPENAI_API_KEY</code> or <code className="font-mono">VITE_CODEFORGE_API_URL</code> to get richer, non-local debug challenges.
        </div>
      )}

      <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-[1fr_140px_140px_110px_auto] lg:grid-cols-[1.5fr_120px_120px_110px_auto]">
          <label className="text-sm font-medium text-gray-700">
            Language
            <select
              value={selectedLanguage}
              onChange={(event) => setSelectedLanguage(event.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-orange-500"
            >
              {languageOptions.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-gray-700">
            Difficulty
            <select
              value={selectedDifficulty}
              onChange={(event) => setSelectedDifficulty(event.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-orange-500"
            >
              {difficultyOptions.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-gray-700">
            Count
            <select
              value={generateCount}
              onChange={(event) => setGenerateCount(Number(event.target.value))}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-orange-500"
            >
              {[1, 3, 5, 8, 10].map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={handleGenerateDebug}
            disabled={generating}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {generating ? 'Generating...' : 'Generate'}
          </button>
          <button
            onClick={solveAllVisible}
            disabled={filteredChallenges.length === 0}
            className="mt-5 rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
          >
            Solve visible
          </button>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-700">
        <span>{filteredChallenges.length} active challenge{filteredChallenges.length === 1 ? '' : 's'}</span>
        {solvedCount > 0 && (
          <span className="rounded bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
            {solvedCount} solved
          </span>
        )}
        {message && <span className="text-gray-600">{message}</span>}
      </div>

      {filteredChallenges.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          No debug challenges match the current filters yet.
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredChallenges.map((challenge) => (
            <div key={challenge.id} className="space-y-3">
              <ChallengeCard challenge={challenge} />
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => toggleHint(challenge.id)}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-orange-300"
                >
                  {openHints[challenge.id] ? 'Hide hint' : 'Show hint'}
                </button>
                <button
                  onClick={() => toggleFix(challenge.id)}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-orange-300"
                >
                  {openFixes[challenge.id] ? 'Hide fix' : 'Show fix'}
                </button>
                <button
                  onClick={() => removeChallenge(challenge.id)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Mark solved
                </button>
              </div>
              {openHints[challenge.id] && (
                <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
                  <p className="font-semibold">Hint</p>
                  <p className="mt-2">{challenge.hint}</p>
                  <p className="mt-3 font-semibold">Fix direction</p>
                  <p className="mt-2">{challenge.fix}</p>
                </div>
              )}
              {openFixes[challenge.id] && (
                <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Corrected code</p>
                  <div className="mt-3">
                    <CodeBlock code={challenge.fixedCode} />
                  </div>
                  <p className="mt-4 font-semibold">Explanation</p>
                  <p className="mt-2 leading-6">{challenge.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DebugArena
