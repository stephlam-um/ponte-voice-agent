const NAV_LINKS = [
  { href: '#team', label: '團隊成員' },
  { href: '#project', label: '參賽項目' },
  { href: '#painpoints', label: '痛點分析' },
  { href: '#highlights', label: '核心亮點' },
  { href: '#goals', label: '參賽目標' },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-900/5 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/小澳logo.webp"
            alt="小澳 Ponte 形象"
            className="h-9 w-9 rounded-full object-cover ring-2 ring-warm-400/60"
          />
          <span className="font-serif text-lg font-bold tracking-wide text-ink-900">
            澳樞 <span className="text-ink-600">Mexus</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink-700 transition-colors hover:text-warm-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#project"
          className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-cream shadow-sm transition-all hover:bg-ink-700 hover:shadow-md"
        >
          聆澳 Ponte
        </a>
      </nav>
    </header>
  )
}
