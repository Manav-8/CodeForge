import { useCallback, useMemo, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import { useProgress } from '../hooks/useProgress'
import { quizTopics } from '../data/mockData'
import {
  generateFundamentalTopics,
  generateQuizQuestions,
} from '../services/challengeApi'

function Fundamentals() {
  const subjects = Object.keys(quizTopics)
  const [activeSubject, setActiveSubject] = useState('OS')
  const [generateCount, setGenerateCount] = useState(5)
  const [subjectData, setSubjectData] = useState(quizTopics)
  const [customTopic, setCustomTopic] = useState('')
  const [openAnswers, setOpenAnswers] = useState({})
  const [selectedTopic, setSelectedTopic] = useState('')
  const [status, setStatus] = useState('')
  const [solvedQuestionCount, setSolvedQuestionCount] = useState(0)
  const [generating, setGenerating] = useState(false)
  const { progress, markTopicDone } = useProgress()

  const selected = useMemo(
    () => subjectData[activeSubject],
    [activeSubject, subjectData],
  )

  const toggleAnswer = useCallback((questionId) => {
    setOpenAnswers((current) => ({
      ...current,
      [questionId]: !current[questionId],
    }))
  }, [])

  const removeQuestion = useCallback((questionId) => {
    setSubjectData((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        questions: current[activeSubject].questions.filter(
          (question) => question.id !== questionId,
        ),
      },
    }))
    setOpenAnswers((current) => {
      const nextAnswers = { ...current }
      delete nextAnswers[questionId]
      return nextAnswers
    })
    setSolvedQuestionCount((current) => current + 1)
    setStatus('Solved question removed from practice prompts.')
  }, [activeSubject])

  const solveAllQuestions = useCallback(() => {
    const questionIds = selected.questions.map((question) => question.id)
    if (questionIds.length === 0) return

    setSubjectData((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        questions: [],
      },
    }))
    setOpenAnswers((current) => {
      const nextAnswers = { ...current }
      questionIds.forEach((id) => delete nextAnswers[id])
      return nextAnswers
    })
    setSolvedQuestionCount((current) => current + questionIds.length)
    setStatus(`${questionIds.length} practice questions solved and removed.`)
  }, [activeSubject, selected.questions])

  const removeTopic = useCallback((topic) => {
    setSubjectData((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        topics: current[activeSubject].topics.filter((item) => item !== topic),
      },
    }))
    if (selectedTopic === topic) setSelectedTopic('')
    markTopicDone(topic)
    setStatus(`${topic} marked complete and removed from active topics.`)
  }, [activeSubject, markTopicDone, selectedTopic])

  const solveAllTopics = useCallback(() => {
    const topics = selected.topics
    if (topics.length === 0) return

    topics.forEach((topic) => markTopicDone(topic))
    setSubjectData((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        topics: [],
      },
    }))
    setSelectedTopic('')
    setStatus(`${topics.length} topics marked done and removed.`)
  }, [activeSubject, markTopicDone, selected.topics])

  function addTopic(event) {
    event.preventDefault()
    const topic = customTopic.trim()
    if (!topic) return

    setSubjectData((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        topics: [topic, ...current[activeSubject].topics],
      },
    }))
    setSelectedTopic(topic)
    setCustomTopic('')
    setStatus(`${topic} added to ${activeSubject}.`)
  }

  async function handleGenerateQuestions(topic = selectedTopic) {
    setGenerating(true)
    setStatus('')
    try {
      const questions = await generateQuizQuestions(
        activeSubject,
        topic,
        subjectData[activeSubject].questions.map((question) => question.question),
        Number(generateCount),
      )
      const existingQuestionText = new Set(
        subjectData[activeSubject].questions.map((question) =>
          question.question.toLowerCase(),
        ),
      )
      const freshQuestions = questions.filter(
        (question) => !existingQuestionText.has(question.question.toLowerCase()),
      )
      setSubjectData((current) => ({
        ...current,
        [activeSubject]: {
          ...current[activeSubject],
          questions: [...freshQuestions, ...current[activeSubject].questions],
        },
      }))
      setStatus(
        freshQuestions.length
          ? `${freshQuestions.length} new practice questions added.`
          : 'No new unique questions found. Try another topic or connect the generator API.',
      )
    } catch (error) {
      setStatus(error.message)
    } finally {
      setGenerating(false)
    }
  }

  async function handleGenerateTopics() {
    setGenerating(true)
    setStatus('')
    try {
      const topics = await generateFundamentalTopics(
        activeSubject,
        subjectData[activeSubject].topics,
      )
      const existingTopics = new Set(
        subjectData[activeSubject].topics.map((topic) => topic.toLowerCase()),
      )
      const freshTopics = topics.filter(
        (topic) => !existingTopics.has(topic.toLowerCase()),
      )
      setSubjectData((current) => ({
        ...current,
        [activeSubject]: {
          ...current[activeSubject],
          topics: [...freshTopics, ...current[activeSubject].topics],
        },
      }))
      setStatus(
        freshTopics.length
          ? `${freshTopics.length} new topics added.`
          : 'No new unique topics found for this subject.',
      )
    } catch (error) {
      setStatus(error.message)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Core CS" title="Fundamentals builder" />

      <div className="grid gap-3 sm:grid-cols-4">
        {subjects.map((subject) => (
          <button
            key={subject}
            onClick={() => setActiveSubject(subject)}
            className={`rounded-lg border p-4 text-left ${
              activeSubject === subject
                ? 'border-orange-400 bg-orange-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <p className="font-semibold text-gray-950">{subject}</p>
            <p className="mt-1 text-sm text-gray-500">
              {subjectData[subject].topics.length} topics
            </p>
          </button>
        ))}
      </div>

      <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-950">
              Practice question count
            </p>
            <p className="text-sm text-gray-500">
              Choose how many fresh fundamentals prompts to add.
            </p>
          </div>
          <select
            value={generateCount}
            onChange={(event) => setGenerateCount(Number(event.target.value))}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
          >
            {[1, 5, 8, 10, 15].map((count) => (
              <option key={count} value={count}>
                {count} question{count > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <SectionHeader title={`${activeSubject} topics`}>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleGenerateTopics}
                disabled={generating}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                Generate topics
              </button>
              <button
                onClick={solveAllTopics}
                disabled={selected.topics.length === 0}
                className="rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
              >
                Solve all topics
              </button>
            </div>
          </SectionHeader>

          <form onSubmit={addTopic} className="mb-4 flex flex-col gap-2 sm:flex-row">
            <input
              value={customTopic}
              onChange={(event) => setCustomTopic(event.target.value)}
              placeholder="Add your own topic, e.g. Semaphores"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
            />
            <button className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
              Add topic
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {selected.topics.map((topic) => {
              const done = progress.completedTopics.includes(topic)
              return (
                <article key={topic} className="rounded-lg border border-gray-200 p-4">
                  <span className={`rounded px-2 py-1 text-xs ${selected.color}`}>
                    {activeSubject}
                  </span>
                  <h3 className="mt-3 font-semibold text-gray-950">{topic}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Revise notes, generate questions, then mark it.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => removeTopic(topic)}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                        done
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-950 text-white'
                      }`}
                    >
                      {done ? 'Remove done' : 'Mark done'}
                    </button>
                    <button
                      onClick={() => {
                        setSelectedTopic(topic)
                        handleGenerateQuestions(topic)
                      }}
                      disabled={generating}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 disabled:opacity-60"
                    >
                      More Qs
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <SectionHeader eyebrow="Quick quiz" title="Practice prompts">
            <div className="flex flex-wrap items-center gap-2">
              {solvedQuestionCount > 0 && (
                <span className="rounded bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-700">
                  {solvedQuestionCount} solved
                </span>
              )}
              <button
                onClick={() => handleGenerateQuestions()}
                disabled={generating}
                className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                {generating ? 'Generating...' : 'Regenerate'}
              </button>
              <button
                onClick={solveAllQuestions}
                disabled={selected.questions.length === 0}
                className="rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
              >
                Solve all
              </button>
            </div>
          </SectionHeader>
          <div className="space-y-3">
            {selected.questions.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
                No active questions left. Generate more when you are ready.
              </div>
            ) : selected.questions.map((question) => (
              <div key={question.id} className="rounded-lg bg-gray-50 p-4 text-sm">
                <p className="font-semibold text-gray-950">{question.question}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => toggleAnswer(question.id)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700"
                  >
                    {openAnswers[question.id] ? 'Hide answer' : 'Show answer'}
                  </button>
                  <button
                    onClick={() => removeQuestion(question.id)}
                    className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Mark solved
                  </button>
                </div>
                {openAnswers[question.id] && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-900">
                    <p className="font-semibold">Answer</p>
                    <p className="mt-1">{question.answer}</p>
                    <p className="mt-3 font-semibold">Explanation</p>
                    <p className="mt-1 leading-6">{question.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          {status && <p className="mt-5 text-sm text-gray-500">{status}</p>}
        </section>
      </div>
    </div>
  )
}

export default Fundamentals
