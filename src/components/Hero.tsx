import { useReveal } from '../hooks/useReveal'

export default function Hero() {
  const leftRef = useReveal<HTMLDivElement>()
  const rightRef = useReveal<HTMLDivElement>()

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16"
      style={{
        background:
          'radial-gradient(52rem 32rem at 82% -10%, rgba(59,123,166,0.14), transparent 60%), radial-gradient(40rem 28rem at -10% 30%, rgba(245,165,36,0.13), transparent 55%), var(--color-cream)',
      }}
    >
      {/* 橋樑弧線裝飾（呼應 Ponte = 橋） */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-ink-200/50"
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 160 Q 360 20 720 160" stroke="currentColor" strokeWidth="2" />
        <path d="M720 160 Q 1080 20 1440 160" stroke="currentColor" strokeWidth="2" />
        <path d="M180 160 Q 720 -40 1260 160" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-32 lg:pt-24">
        {/* 左側：文字 */}
        <div ref={leftRef} className="reveal">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-ink-900 px-3.5 py-1.5 text-xs font-bold tracking-wider text-warm-300">
              社會創新賽道
            </span>
            <span className="rounded-full border border-ink-300 bg-paper px-3.5 py-1.5 text-xs font-medium text-ink-700">
              長者社區數字公共服務場景
            </span>
          </div>

          <h1 className="mt-7 font-serif text-5xl font-black leading-tight tracking-tight text-ink-950 sm:text-6xl">
            澳樞{' '}
            <span className="bg-gradient-to-r from-ink-600 to-ink-400 bg-clip-text text-transparent">
              Mexus
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-600">
            「澳樞」——澳門的樞紐，連結長者與數字社會；「Mexus」取自 Macau +
            exus（樞紐／連結），是我們作為「人與科技之間橋樑」的角色。
          </p>

          {/* 核心定位 */}
          <blockquote className="mt-8 border-l-4 border-warm-500 bg-paper/80 py-4 pl-5 pr-6 shadow-sm">
            <p className="text-base leading-relaxed text-ink-800 sm:text-lg">
              本項目改善的是澳門
              <strong className="mx-1 text-warm-700">長者社區數字公共服務</strong>
              場景
            </p>
          </blockquote>

          {/* Slogan */}
          <p className="mt-8 font-serif text-2xl font-bold leading-snug text-ink-900 sm:text-[1.7rem]">
            聆澳 Ponte：
            <br className="sm:hidden" />
            讓每一位長者，都能聽見
            <span className="relative mx-1 inline-block text-warm-600">
              科技的溫度
              <svg
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full text-warm-300"
                viewBox="0 0 120 8"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M2 6 Q 60 -2 118 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-600">
            「聆澳」——聆聽澳門、聆聽長者的聲音；「Ponte」在葡語中意為「橋」，象徵粵語語音
            AI 是長者與數字政府之間的橋樑，也呼應澳門的中葡文化底蘊。
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#project"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-bold text-cream shadow-lg shadow-ink-900/20 transition-all hover:-translate-y-0.5 hover:bg-ink-700"
            >
              認識聆澳 Ponte
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#team"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink-300 bg-paper px-6 py-3 text-sm font-bold text-ink-800 transition-all hover:-translate-y-0.5 hover:border-warm-500 hover:text-warm-700"
            >
              認識團隊
            </a>
          </div>
        </div>

        {/* 右側：小澳形象 */}
        <div ref={rightRef} className="reveal relative mx-auto w-full max-w-md" style={{ transitionDelay: '120ms' }}>
          {/* 聲波圓環 —— 呼應「聆聽」 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-ring-pulse h-72 w-72 rounded-full border-2 border-ink-300/60 sm:h-80 sm:w-80" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="animate-ring-pulse h-72 w-72 rounded-full border-2 border-warm-400/60 sm:h-80 sm:w-80"
              style={{ animationDelay: '1.6s' }}
            />
          </div>

          {/* 主形象 */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-ink-100 via-paper to-warm-100 shadow-inner sm:h-80 sm:w-80" />
            <img
              src="/小澳logo.webp"
              alt="小澳 Ponte —— 融合澳門文化底蘊與未來科技感的 3D 小女孩形象"
              className="animate-float-soft relative z-10 h-72 w-auto drop-shadow-2xl sm:h-[22rem]"
            />
          </div>

          {/* 漂浮對話氣泡 */}
          <div className="absolute -left-2 top-8 z-20 rounded-2xl rounded-bl-sm border border-ink-100 bg-paper px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-sm font-bold text-ink-900">你好！我係小澳 Ponte 👋</p>
            <p className="mt-0.5 text-xs text-ink-500">有咩可以幫到你？</p>
          </div>
          <div className="absolute -right-1 bottom-10 z-20 flex items-center gap-2.5 rounded-2xl rounded-br-sm border border-ink-100 bg-paper px-4 py-3 shadow-lg sm:-right-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warm-100 text-base">
              📞
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900">打電話 · 講粵語</p>
              <p className="text-xs text-ink-500">零學習成本</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
