import type { HTMLAttributes } from 'react'

type SectionTone = 'dark' | 'mint' | 'white'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone
  eyebrow?: string
}

const toneStyles: Record<SectionTone, string> = {
  dark: 'bg-forest text-white',
  mint: 'bg-mint text-ink',
  white: 'bg-white text-ink',
}

export function Section({
  tone = 'mint',
  eyebrow,
  className = '',
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={`${toneStyles[tone]} scroll-mt-16 py-20 md:py-28 ${className}`}
      {...props}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {eyebrow && (
          <p className="mb-6 text-sm font-light uppercase tracking-[0.2em] opacity-70">
            {eyebrow}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
