interface HeadingProps {
  bold: string
  light?: string
  badge?: string
  size?: 'md' | 'lg'
  as?: 'h1' | 'h2' | 'h3'
}

const sizeStyles = {
  md: 'text-3xl md:text-4xl',
  lg: 'text-4xl md:text-6xl',
}

export function Heading({
  bold,
  light,
  badge,
  size = 'md',
  as: Tag = 'h2',
}: HeadingProps) {
  return (
    <Tag
      className={`${sizeStyles[size]} flex flex-wrap items-center gap-x-3 gap-y-2 leading-tight`}
    >
      <span>
        <strong className="font-semibold">{bold}</strong>
        {light && <span className="font-light"> {light}</span>}
      </span>
      {badge && (
        <span className="rounded-md bg-pine px-3 py-1 text-sm font-normal text-white">
          {badge}
        </span>
      )}
    </Tag>
  )
}
