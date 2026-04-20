function BrandLogo({ dark = false, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-orange-500 text-slate-950 shadow-lg shadow-orange-500/20">
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-7 w-7"
          fill="none"
        >
          <path
            d="M30.5 8.5 38 16l-3.3 3.3-7.5-7.5 3.3-3.3Z"
            fill="currentColor"
          />
          <path
            d="m25.5 14.5 8 8-3.2 3.2-8-8 3.2-3.2Z"
            fill="currentColor"
            opacity=".82"
          />
          <path
            d="M15 32h18l-4 5H19l-4-5Z"
            fill="currentColor"
          />
          <path
            d="M11 28h26v4H11v-4Z"
            fill="currentColor"
          />
          <path
            d="m20.3 20.8-8.1 8.1"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M16 38h18"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!compact && (
        <div>
          <p
            className={`brand-font text-2xl font-black tracking-wide ${
              dark ? 'text-white' : 'text-slate-950'
            }`}
          >
            Code<span className="text-orange-500">Forge</span>
          </p>
          <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
            build sharper coding instincts
          </p>
        </div>
      )}
    </div>
  )
}

export default BrandLogo
