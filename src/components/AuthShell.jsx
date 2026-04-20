import BrandLogo from './BrandLogo'

function AuthShell({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen bg-gray-100 lg:grid-cols-[1fr_480px]">
      <section className="hidden bg-[#070a12] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="max-w-5xl">
          <BrandLogo dark />
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight">
            Practice like a CS student who has placements next month.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Read unfamiliar snippets, fix bugs, revise OS and DBMS, then save
            the exact notes you want before interviews.
          </p>

          <div className="mt-10 grid max-w-5xl gap-5 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-5 shadow-2xl shadow-black/20">
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs text-slate-500">debug-arena.js</span>
              </div>
              <pre className="overflow-hidden text-sm leading-7 text-slate-300">
                <code>{`function fixBug(scores) {
  const sorted = [...scores].sort(compare)
  return sorted.slice(0, 3)
}

// solved: mutation bug
// next: stale React state`}</code>
              </pre>
            </div>

            <div className="space-y-4">
              {[
                ['6 day streak', 'Small sessions that actually continue.'],
                ['18 topics revised', 'OS, DBMS, CN, and OOP in rotation.'],
                ['11 bugs fixed', 'Debugging practice without random noise.'],
              ].map(([label, detail]) => (
                <div
                  key={label}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-4"
                >
                  <p className="font-semibold text-white">{label}</p>
                  <p className="mt-1 text-sm text-slate-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
          {['Code reading', 'Debug arena', 'CS fundamentals', 'Notes'].map(
            (item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-800 px-4 py-2"
              >
                {item}
              </span>
            ),
          )}
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 lg:px-8">
        <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-7 shadow-sm">
          <div className="mb-5 lg:hidden">
            <BrandLogo />
          </div>
          <h2 className="text-2xl font-semibold text-gray-950">{title}</h2>
          <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  )
}

export default AuthShell
