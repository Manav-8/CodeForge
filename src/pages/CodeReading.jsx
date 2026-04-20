import { useCallback, useEffect, useMemo, useState } from 'react'
import ChallengeCard from '../components/ChallengeCard'
import SectionHeader from '../components/SectionHeader'
import { codeChallenges } from '../data/mockData'
import { useProgress } from '../hooks/useProgress'
import { generateCodeReadingChallenges, hasRemoteGenerator, practiceLanguages } from '../services/challengeApi'

const difficultyOptions = ['All', 'Easy', 'Medium', 'Hard']
const languageOptions = ['All', ...practiceLanguages]

function CodeReading() {
  const [selectedLanguage, setSelectedLanguage] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium')
  const [generateCount, setGenerateCount] = useState(3)
  const [challenges, setChallenges] = useState(codeChallenges)
  const [openAnswers, setOpenAnswers] = useState({})
  const [solvedCount, setSolvedCount] = useState(0)
  const [generating, setGenerating] = useState(false)
  const [message, setMessage] = useState('')
  const { markReadingSolved } = useProgress()

  const dedupeStoredChallenges = useCallback((items) => {
    const seen = new Set()
    return items.filter((challenge) => {
      const key = challenge.code || challenge.prompt || challenge.title || challenge.id
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [])

  useEffect(() => {
    const stored = sessionStorage.getItem('codeReadingChallenges')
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
        selectedLanguage === 'All' || challenge.topic === selectedLanguage
      const matchesDifficulty =
        selectedDifficulty === 'All' || challenge.level === selectedDifficulty
      return matchesLanguage && matchesDifficulty
    })
  }, [selectedLanguage, selectedDifficulty, challenges])

  const toggleAnswer = useCallback((challengeId) => {
    setOpenAnswers((current) => ({
      ...current,
      [challengeId]: !current[challengeId],
    }))
  }, [])

  const removeChallenge = useCallback(
    (challengeId) => {
      setChallenges((current) => {
        const updated = current.filter((challenge) => challenge.id !== challengeId)
        sessionStorage.setItem('codeReadingChallenges', JSON.stringify(updated))
        return updated
      })
      setOpenAnswers((current) => {
        const nextAnswers = { ...current }
        delete nextAnswers[challengeId]
        return nextAnswers
      })
      setSolvedCount((current) => current + 1)
      markReadingSolved()
      setMessage('Challenge solved and removed from the list.')
    },
    [markReadingSolved],
  )

  const solveAllVisible = useCallback(() => {
    const visibleIds = new Set(filteredChallenges.map((challenge) => challenge.id))
    if (visibleIds.size === 0) return

    setChallenges((current) => {
      const updated = current.filter((challenge) => !visibleIds.has(challenge.id))
      sessionStorage.setItem('codeReadingChallenges', JSON.stringify(updated))
      return updated
    })
    setOpenAnswers((current) => {
      const nextAnswers = { ...current }
      visibleIds.forEach((id) => delete nextAnswers[id])
      return nextAnswers
    })
    setSolvedCount((current) => current + visibleIds.size)
    markReadingSolved(visibleIds.size)
    setMessage(`${visibleIds.size} challenges solved.`)
  }, [filteredChallenges, markReadingSolved])

  async function handleGenerateChallenge() {
    setGenerating(true)
    setMessage('')

    try {
      const existingKeys = challenges.map((item) => item.code || item.prompt || item.title)
      const newChallenges = await generateCodeReadingChallenges(
        selectedLanguage,
        selectedDifficulty,
        challenges.map((item) => item.title),
        Number(generateCount),
        existingKeys,
      )

      setChallenges((current) => {
        const seen = new Set(current.map((item) => item.code || item.prompt || item.title))
        const uniqueNew = newChallenges.filter((challenge) => {
          const key = challenge.code || challenge.prompt || challenge.title
          if (seen.has(key)) return false
          seen.add(key)
          return true
        })
        const updated = [...uniqueNew, ...current]
        sessionStorage.setItem('codeReadingChallenges', JSON.stringify(updated))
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
      <SectionHeader eyebrow="Trainer" title="Code Reading" />
      {!hasRemoteGenerator && (
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
          No external generator is configured. Set <code className="font-mono">VITE_OPENAI_API_KEY</code> or <code className="font-mono">VITE_CODEFORGE_API_URL</code> to get richer, non-local questions.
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
            onClick={handleGenerateChallenge}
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
          No challenges match this language and difficulty yet.
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredChallenges.map((challenge) => (
            <div key={challenge.id} className="space-y-3">
              <ChallengeCard
                challenge={challenge}
                showAnswer={Boolean(openAnswers[challenge.id])}
              />
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => toggleAnswer(challenge.id)}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-orange-300"
                >
                  {openAnswers[challenge.id] ? 'Hide answer' : 'Show answer'}
                </button>
                <button
                  onClick={() => removeChallenge(challenge.id)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Mark solved
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CodeReading
