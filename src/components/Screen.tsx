import type { ImgHTMLAttributes } from 'react'

export function Screen({
  className = '',
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      loading="lazy"
      alt={alt}
      className={`w-full rounded-3xl shadow-[0_20px_50px_-20px_rgba(6,36,31,0.35)] ${className}`}
      {...props}
    />
  )
}
