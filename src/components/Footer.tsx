export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 pt-16">
      {/* 橋樑弧線裝飾 */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full text-ink-800/40"
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 96 Q 360 8 720 96" stroke="currentColor" strokeWidth="1.5" />
        <path d="M720 96 Q 1080 8 1440 96" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* 品牌 */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/小澳logo.webp"
                alt="小澳 Ponte 形象"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-warm-400/60"
              />
              <div>
                <p className="font-serif text-xl font-black text-cream">
                  澳樞 <span className="text-ink-300">Mexus</span>
                </p>
                <p className="text-xs text-ink-400">澳門的樞紐 · 連結長者與數字社會</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-serif text-base font-bold leading-relaxed text-warm-300">
              「讓每一位長者，都能聽見科技的溫度。」
            </p>
          </div>

          {/* 項目 */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-ink-400">參賽項目</h4>
            <p className="mt-4 font-bold text-cream">聆澳 Ponte</p>
            <p className="mt-1 text-sm text-ink-300">全民數字助手</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              打電話 · 講粵語 · 零學習成本
              <br />
              查資訊、做預約、尋求幫助
            </p>
          </div>

          {/* 聯繫 */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-ink-400">聯繫我們</h4>
            <p className="mt-4 text-sm leading-relaxed text-ink-300">
              團隊郵箱與社交帳號
              <br />
              將於後續補充，敬請期待。
            </p>
            <a
              href="#top"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-700 px-4 py-2 text-xs font-bold text-ink-200 transition-colors hover:border-warm-400 hover:text-warm-300"
            >
              回到頂部 ↑
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-800/80 pt-6 text-xs text-ink-500 sm:flex-row">
          <p>© 澳樞 Mexus · 聆澳 Ponte —— 全民數字助手</p>
          <p>社會創新賽道 · 長者社區數字公共服務場景</p>
        </div>
      </div>
    </footer>
  )
}
