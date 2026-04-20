import CodeBlock from './CodeBlock'

function ChallengeCard({ challenge, showAnswer = false }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded bg-orange-100 px-2 py-1 text-xs font-semibold text-orange-700">
          {challenge.type || challenge.language}
        </span>
        <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
          {challenge.level}
        </span>
        {challenge.time && (
          <span className="text-xs text-gray-500">{challenge.time}</span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-950">{challenge.title}</h3>
      <p className="mb-4 mt-1 text-sm text-gray-600">
        {challenge.prompt || challenge.hint}
      </p>
      <CodeBlock code={challenge.code || challenge.buggyCode} />
      {showAnswer && challenge.answer && (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p className="font-semibold">Answer</p>
          <p className="mt-1">{challenge.answer}</p>
          {challenge.explanation && (
            <>
              <p className="mt-3 font-semibold">Explanation</p>
              <p className="mt-1 leading-6">{challenge.explanation}</p>
            </>
          )}
        </div>
      )}
    </article>
  )
}

export default ChallengeCard
