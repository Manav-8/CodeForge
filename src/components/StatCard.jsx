function StatCard({ label, value, hint }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-gray-950">{value}</p>
      <p className="mt-2 text-sm text-gray-500">{hint}</p>
    </article>
  )
}

export default StatCard
