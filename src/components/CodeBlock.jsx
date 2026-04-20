function CodeBlock({ code }) {
  return (
    <pre className="code-scroll overflow-auto rounded-lg bg-slate-950 p-4 text-sm leading-6 text-slate-100">
      <code>{code}</code>
    </pre>
  )
}

export default CodeBlock
