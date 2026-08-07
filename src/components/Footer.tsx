import { DEMO_REPO_URL, GITHUB_URL, LIVE_DEMO_URL } from '../content/ponte'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 pt-16">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full text-ink-800/40" viewBox="0 0 1440 96" fill="none" preserveAspectRatio="none"><path d="M0 96 Q 360 8 720 96" stroke="currentColor" strokeWidth="1.5" /><path d="M720 96 Q 1080 8 1440 96" stroke="currentColor" strokeWidth="1.5" /></svg>
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><div className="flex items-center gap-3"><img src="/ponte-avatar.png" alt="聆澳 Ponte 吉祥物" width="1024" height="1024" className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-warm-400/60" /><div><p className="font-serif text-xl font-black text-cream">Mexus <span className="text-ink-300">× Ponte</span></p><p className="text-xs text-ink-400">Mexus 團隊打造的公共服務入口</p></div></div><p className="mt-5 max-w-sm font-serif text-base font-bold leading-relaxed text-warm-300">「讓長者以自然語言，安心辦理公共服務。」</p></div>
          <div><h4 className="text-xs font-bold tracking-[0.2em] text-ink-400">產品</h4><p className="mt-4 font-bold text-cream">聆澳 Ponte</p><p className="mt-1 text-sm text-ink-300">Mexus 團隊的公共服務自然語言入口</p><a href={LIVE_DEMO_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-700 px-4 text-sm font-bold text-ink-200 transition-colors duration-200 hover:border-warm-400 hover:text-warm-300">開啟 live demo <Icon name="arrow" className="h-4 w-4" /></a></div>
          <div><h4 className="text-xs font-bold tracking-[0.2em] text-ink-400">更多資訊</h4><p className="mt-4 text-sm leading-relaxed text-ink-300">這是展示用途的 mock data。請勿輸入真實個人、醫療或身份資料。</p><div className="mt-4 flex flex-wrap gap-2"><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-700 px-4 text-xs font-bold text-ink-200 transition-colors duration-200 hover:border-warm-400 hover:text-warm-300">Landing repo <Icon name="arrow" className="h-4 w-4" /></a><a href={DEMO_REPO_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-700 px-4 text-xs font-bold text-ink-200 transition-colors duration-200 hover:border-warm-400 hover:text-warm-300">Demo repo <Icon name="arrow" className="h-4 w-4" /></a><a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-700 px-4 text-xs font-bold text-ink-200 transition-colors duration-200 hover:border-warm-400 hover:text-warm-300">回到頂部 <Icon name="arrow" className="h-4 w-4 -rotate-90" /></a></div></div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-800/80 pt-6 text-xs text-ink-500 sm:flex-row"><p>© Mexus · 聆澳 Ponte 公共服務自然語言入口</p><p>展示原型 · mock data only</p></div>
      </div>
    </footer>
  )
}
