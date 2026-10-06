import type { ReactNode } from 'react'
import { Heading } from './Heading'
import { Screen } from './Screen'

interface FeatureProps {
  bold: string
  light: string
  badge: string
  image: string
  alt: string
  reverse?: boolean
  children: ReactNode
}

export function Feature({
  bold,
  light,
  badge,
  image,
  alt,
  reverse = false,
  children,
}: FeatureProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={reverse ? 'md:order-2' : ''}>
        <Screen src={image} alt={alt} />
      </div>
      <div className="flex flex-col gap-6">
        <Heading bold={bold} light={light} badge={badge} as="h3" />
        {children}
      </div>
    </div>
  )
}
