import type { ReactNode } from 'react'
import { Heading } from './Heading'
import { Screen } from './Screen'

interface ScreenCardProps {
  bold: string
  light: string
  image: string
  alt: string
  children: ReactNode
}

export function ScreenCard({ bold, light, image, alt, children }: ScreenCardProps) {
  return (
    <article className="flex flex-col gap-6">
      <Heading bold={bold} light={light} as="h3" />
      <p className="text-base leading-relaxed font-light md:text-lg">{children}</p>
      <Screen src={image} alt={alt} className="mt-2" />
    </article>
  )
}
