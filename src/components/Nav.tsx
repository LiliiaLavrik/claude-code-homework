const links = [
  { href: '#challenge', label: 'Challenge' },
  { href: '#role', label: 'Role' },
  { href: '#decisions', label: 'Decisions' },
  { href: '#accounts', label: 'Accounts' },
  { href: '#impact', label: 'Impact' },
]

export function Nav({ portfolioUrl }: { portfolioUrl: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-forest/95 text-white backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-10">
        <a href={portfolioUrl} className="text-sm font-light hover:underline">
          ← Back to portfolio
        </a>
        <ul className="hidden gap-8 text-sm font-light md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="opacity-80 transition-opacity hover:opacity-100">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
