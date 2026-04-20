import { useCallback, useMemo, useState } from 'react'
import { ProgressContext } from './progressContextValue'
import { useAuth } from '../hooks/useAuth'

const emptyProgress = {
  streak: 0,
  solvedToday: 0,
  readingAccuracy: 0,
  readingSolved: 0,
  debugWins: 0,
  completedTopics: [],
}

export function ProgressProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.uid ?? 'guest'

  const [progressByUser, setProgressByUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('codeforge-progress-by-user')) ?? {}
    } catch {
      return {}
    }
  })

  const progress = progressByUser[userId] ?? emptyProgress

  const saveProgressByUser = useCallback((nextProgressByUser) => {
    localStorage.setItem(
      'codeforge-progress-by-user',
      JSON.stringify(nextProgressByUser),
    )
  }, [])

  const setProgress = useCallback((update) => {
    setProgressByUser((current) => {
      const currentUserProgress = current[userId] ?? emptyProgress
      const nextUserProgress =
        typeof update === 'function' ? update(currentUserProgress) : update
      const nextProgressByUser = {
        ...current,
        [userId]: {
          ...emptyProgress,
          ...nextUserProgress,
        },
      }
      saveProgressByUser(nextProgressByUser)
      return nextProgressByUser
    })
  }, [saveProgressByUser, userId])

  const markTopicDone = useCallback((topic) => {
    setProgress((current) => {
      if (current.completedTopics.includes(topic)) return current
      return {
        ...current,
        completedTopics: [...current.completedTopics, topic],
      }
    })
  }, [setProgress])

  const markReadingSolved = useCallback((count = 1) => {
    setProgress((current) => {
      const solved = current.readingSolved + count
      return {
        ...current,
        solvedToday: current.solvedToday + count,
        readingSolved: solved,
        readingAccuracy: Math.min(100, 50 + solved * 5),
      }
    })
  }, [setProgress])

  const markDebugSolved = useCallback((count = 1) => {
    setProgress((current) => ({
      ...current,
      solvedToday: current.solvedToday + count,
      debugWins: current.debugWins + count,
    }))
  }, [setProgress])

  const clearMyProgress = useCallback(() => {
    setProgress(emptyProgress)
  }, [setProgress])

  const value = useMemo(
    () => ({
      progress,
      setProgress,
      markTopicDone,
      markReadingSolved,
      markDebugSolved,
      clearMyProgress,
    }),
    [
      progress,
      setProgress,
      markTopicDone,
      markReadingSolved,
      markDebugSolved,
      clearMyProgress,
    ],
  )

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
