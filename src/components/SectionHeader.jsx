function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-semibold text-gray-950">{title}</h2>
      </div>
      {children}
    </div>
  )
}

export default SectionHeader
