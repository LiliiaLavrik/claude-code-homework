interface DecisionCardProps {
  index: number
  title: string
  problem: string
  decision: string
  result: string
}

export function DecisionCard({ index, title, problem, decision, result }: DecisionCardProps) {
  const rows = [
    { label: 'Problem', text: problem },
    { label: 'Decision', text: decision },
  ]

  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-mint-deep bg-white p-6 md:p-8">
      <div className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-pine text-sm font-medium text-white">
          {index}
        </span>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      {rows.map((row) => (
        <div key={row.label}>
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-brand">
            {row.label}
          </p>
          <p className="text-base leading-relaxed font-light">{row.text}</p>
        </div>
      ))}
      <p className="mt-auto rounded-xl bg-mint px-4 py-3 text-sm font-medium">
        <span className="mr-2 text-brand">Result</span>
        {result}
      </p>
    </article>
  )
}
