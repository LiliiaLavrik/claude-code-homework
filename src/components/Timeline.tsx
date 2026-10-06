interface Phase {
  year: string
  title: string
  items: string[]
}

export function Timeline({ phases }: { phases: Phase[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-4">
      {phases.map((phase) => (
        <li key={phase.year} className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="size-3 rounded-full bg-pine" aria-hidden />
            <span className="text-sm font-medium">{phase.year}</span>
            <span className="h-px flex-1 border-t border-dashed border-pine/30" aria-hidden />
          </div>
          <div className="overflow-hidden rounded-xl border border-mint-deep bg-white">
            <h3 className="bg-mint-deep px-4 py-3 text-base font-medium">{phase.title}</h3>
            <ul className="flex list-disc flex-col gap-1 py-4 pr-4 pl-8 text-sm font-light">
              {phase.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
