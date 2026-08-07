import { useReveal } from '../hooks/useReveal'
import { LIVE_DEMO_URL } from '../content/ponte'
import Icon from './Icon'

export default function Hero() {
  const leftRef = useReveal<HTMLDivElement>()
  const rightRef = useReveal<HTMLDivElement>()

  return (
    <section id="top" className="relative overflow-hidden pt-16" style={{ background: 'radial-gradient(52rem 32rem at 82% -10%, rgba(59,123,166,0.14), transparent 60%), radial-gradient(40rem 28rem at -10% 30%, rgba(245,165,36,0.13), transparent 55%), var(--color-cream)' }}>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-ink-200/50" viewBox="0 0 1440 160" fill="none" preserveAspectRatio="none">
        <path d="M0 160 Q 360 20 720 160" stroke="currentColor" strokeWidth="2" />
        <path d="M720 160 Q 1080 20 1440 160" stroke="currentColor" strokeWidth="2" />
        <path d="M180 160 Q 720 -40 1260 160" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-32 lg:pt-24">
        <div ref={leftRef} className="reveal">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-ink-900 px-3.5 py-1.5 text-xs font-bold tracking-wider text-warm-300">自然語言入口</span>
            <span className="rounded-full border border-ink-300 bg-paper px-3.5 py-1.5 text-xs font-medium text-ink-700">瀏覽器語音／文字體驗</span>
          </div>

          <h1 className="mt-7 font-serif text-5xl font-black leading-tight tracking-tight text-ink-950 sm:text-6xl">聆澳 <span className="bg-gradient-to-r from-ink-600 to-ink-400 bg-clip-text text-transparent">Ponte</span></h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">Ponte 是面向長者的公共服務入口。你可以在瀏覽器說出或輸入需要，逐步查看服務、資料和下一步。</p>

          <blockquote className="mt-8 border-l-4 border-warm-500 bg-paper/80 py-4 pl-5 pr-6 shadow-sm">
            <p className="text-base leading-relaxed text-ink-800 sm:text-lg">讓長者以自然語言，安心辦理公共服務。</p>
          </blockquote>

          <p className="mt-8 font-serif text-2xl font-bold leading-snug text-ink-900 sm:text-[1.7rem]">聆澳 Ponte：<br className="sm:hidden" />讓公共服務變得 <span className="relative mx-1 inline-block text-warm-600">看得懂、跟得到<svg aria-hidden="true" className="absolute -bottom-1.5 left-0 w-full text-warm-300" viewBox="0 0 160 8" fill="none" preserveAspectRatio="none"><path d="M2 6 Q 80 -2 158 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span></p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">語音或文字輸入會交給受控工作流處理；涉及建立預約等變更時，會先顯示內容並要求確認。</p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={LIVE_DEMO_URL} target="_blank" rel="noreferrer" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-bold text-cream shadow-lg shadow-ink-900/20 transition-colors duration-200 hover:bg-ink-700">立即體驗 <Icon name="arrow" className="transition-transform duration-200 group-hover:translate-x-1" /></a>
            <a href="#services" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink-300 bg-paper px-6 text-sm font-bold text-ink-800 transition-colors duration-200 hover:border-warm-500 hover:text-warm-700">查看可體驗服務</a>
          </div>
        </div>

        <div ref={rightRef} className="reveal relative mx-auto w-full max-w-md" style={{ transitionDelay: '120ms' }}>
          <div className="absolute inset-0 flex items-center justify-center"><div className="animate-ring-pulse h-72 w-72 rounded-full border-2 border-ink-300/60 sm:h-80 sm:w-80" /></div>
          <div className="absolute inset-0 flex items-center justify-center"><div className="animate-ring-pulse h-72 w-72 rounded-full border-2 border-warm-400/60 sm:h-80 sm:w-80" style={{ animationDelay: '1.6s' }} /></div>
          <div className="relative flex items-center justify-center"><div className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-ink-100 via-paper to-warm-100 shadow-inner sm:h-80 sm:w-80" /><img src="/ponte-avatar.png" alt="聆澳 Ponte 吉祥物，代表連結長者與公共服務的橋樑" width="1024" height="1024" className="animate-float-soft relative z-10 aspect-square h-72 w-72 rounded-[2.5rem] object-cover object-top drop-shadow-2xl sm:h-[22rem] sm:w-[22rem]" /></div>
          <div className="absolute -left-2 top-8 z-20 rounded-2xl rounded-bl-sm border border-ink-100 bg-paper px-4 py-3 shadow-lg sm:-left-8"><p className="text-sm font-bold text-ink-900">你好，我係 Ponte。</p><p className="mt-0.5 text-xs text-ink-500">你可以說出或輸入需要。</p></div>
          <div className="absolute -right-1 bottom-10 z-20 flex items-center gap-2.5 rounded-2xl rounded-br-sm border border-ink-100 bg-paper px-4 py-3 shadow-lg sm:-right-6"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-warm-100 text-warm-700"><Icon name="mic" className="h-4 w-4" /></span><div><p className="text-sm font-bold text-ink-900">語音或文字輸入</p><p className="text-xs text-ink-500">瀏覽器內直接體驗</p></div></div>
        </div>
      </div>
    </section>
  )
}
