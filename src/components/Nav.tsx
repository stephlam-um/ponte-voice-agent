import { useEffect, useState } from 'react'
import { LIVE_DEMO_URL } from '../content/ponte'
import Icon from './Icon'

const NAV_LINKS = [
  { href: '#services', label: '可體驗服務' },
  { href: '#how-it-works', label: '如何運作' },
  { href: '#trust', label: '可信設計' },
  { href: '#architecture', label: '系統架構' },
  { href: '#team', label: '團隊' },
]

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-900/5 bg-cream/90 backdrop-blur-md">
      <a href="#main-content" className="skip-link">跳到主要內容</a>
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8" aria-label="主要導覽">
        <a href="#top" className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-full" onClick={() => setIsOpen(false)}>
          <img src="/ponte-avatar.png" alt="聆澳 Ponte 吉祥物" width="40" height="40" className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-warm-400/60" />
          <span className="font-serif text-lg font-bold tracking-wide text-ink-900">聆澳 <span className="text-ink-600">Ponte</span></span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}><a href={link.href} className="flex min-h-11 items-center rounded-full px-1 text-sm font-medium text-ink-700 transition-colors duration-200 hover:text-warm-600">{link.label}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={LIVE_DEMO_URL} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center rounded-full bg-ink-900 px-4 text-sm font-bold text-cream shadow-sm transition-colors duration-200 hover:bg-ink-700 sm:inline-flex">立即體驗</a>
          <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ink-200 bg-paper text-ink-900 transition-colors duration-200 hover:border-ink-500 md:hidden" aria-label={isOpen ? '關閉導覽選單' : '開啟導覽選單'} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen((open) => !open)}>
            <Icon name={isOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`${isOpen ? 'block' : 'hidden'} border-t border-ink-900/5 bg-cream px-5 pb-4 md:hidden`}>
        <ul className="mx-auto max-w-6xl pt-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}><a href={link.href} className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-ink-800 transition-colors duration-200 hover:bg-ink-50 hover:text-warm-700" onClick={() => setIsOpen(false)}>{link.label}</a></li>
          ))}
          <li className="pt-2 sm:hidden"><a href={LIVE_DEMO_URL} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center rounded-full bg-ink-900 px-4 text-sm font-bold text-cream">立即體驗 live demo</a></li>
        </ul>
      </div>
    </header>
  )
}
