type StatTone = 'light' | 'dark'

interface StatCardProps {
  value: string
  label: string
  note: string
  tone?: StatTone
}

const toneStyles: Record<StatTone, string> = {
  light: 'bg-white border border-mint-deep text-ink',
  dark: 'bg-pine text-white',
}

export function StatCard({ value, label, note, tone = 'light' }: StatCardProps) {
  return (
    <div className={`${toneStyles[tone]} flex flex-col gap-1 rounded-2xl p-6`}>
      <p className="text-4xl font-semibold tracking-tight md:text-5xl">{value}</p>
      <p className="mt-2 text-base font-medium">{label}</p>
      <p className="text-sm font-light opacity-70">{note}</p>
    </div>
  )
}
