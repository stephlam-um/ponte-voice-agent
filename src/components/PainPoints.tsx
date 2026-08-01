import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

const CURRENT_STATS = [
  { value: '90.8%', label: '長者有使用智能手機', tone: 'ink' as const },
  { value: '76.8%', label: '害怕不懂操作（近八成）', tone: 'warm' as const },
  { value: '57%', label: '安裝了政府「一戶通」應用', tone: 'ink' as const },
  { value: '18.6%', label: '認為數據套餐與手機價格昂貴', tone: 'ink' as const },
]

const AGING_STATS = [
  { value: '≈14%', label: '澳門 65 歲及以上人口佔比' },
  { value: '26.1%', label: '老年撫養比（2024 年，不足 4 名成年人撫養 1 名長者）' },
  { value: '2040', label: '預測達到「超老齡社會」臨界點' },
]

const GAPS = [
  {
    icon: '🎓',
    title: '「教用手機」思路見效慢',
    desc: '長者培訓課程成本高、覆蓋窄，且隨應用更新容易「學了就忘」。敬老總會亦指出長者手機使用基本處於初期階段，需拓寬學習渠道。',
  },
  {
    icon: '📱',
    title: '現有應用門檻高',
    desc: '「一戶通」等政務 App 功能強，但小字體、多層菜單、驗證碼對長者不友善。',
  },
  {
    icon: '🏠',
    title: '智慧養老覆蓋率低',
    desc: '澳門「助老」智慧平台設計研究顯示，智慧養老產品總體覆蓋率僅約 15% 長者使用。',
  },
  {
    icon: '🗂️',
    title: '回收資訊分散',
    desc: '回收點位置、時間、回饋規則散見於多個網站與單張，缺乏「問一句就有答案」的統一入口。',
  },
]

function StatCard({ value, label, tone }: { value: string; label: string; tone?: 'ink' | 'warm' }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-paper p-5 text-center shadow-sm">
      <p className={`font-serif text-3xl font-black sm:text-4xl ${tone === 'warm' ? 'text-warm-600' : 'text-ink-800'}`}>
        {value}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-600">{label}</p>
    </div>
  )
}

export default function PainPoints() {
  const statsRef = useReveal<HTMLDivElement>()
  const agingRef = useReveal<HTMLDivElement>()
  const gapsRef = useReveal<HTMLDivElement>()
  const breakthroughRef = useReveal<HTMLDivElement>()

  return (
    <section id="painpoints" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="WHY IT MATTERS"
          title="現實痛點分析"
          description="數字鴻溝不是假設——它真實存在，而且隨著老齡化加速持續擴大。"
        />

        {/* ① 現狀問題 */}
        <div ref={statsRef} className="reveal mt-14">
          <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-ink-950 sm:text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-black text-warm-300">
              ①
            </span>
            現狀：長者「有手機、不會用」，數字鴻溝真實存在
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CURRENT_STATS.map((stat) => (
              <StatCard key={stat.value} {...stat} />
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-500">
            數據來源：澳門敬老總會「長者使用智能手機」調查（2024 年，成功訪問 1,324 位 60 歲以上長者）·{' '}
            <a
              href="https://www.ageing.ias.gov.mo/news/announcement/post_3255"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink-300 underline-offset-2 hover:text-warm-700"
            >
              長者事務委員會
            </a>
          </p>
        </div>

        {/* ② 影響範圍 */}
        <div ref={agingRef} className="reveal mt-14">
          <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-ink-950 sm:text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-black text-warm-300">
              ②
            </span>
            影響範圍：老齡化加速，受影響人群持續擴大
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {AGING_STATS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl border border-ink-100 bg-gradient-to-b from-paper to-ink-50/60 p-6 text-center shadow-sm"
              >
                <p className="font-serif text-4xl font-black text-ink-900">{stat.value}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-600">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-2xl bg-ink-50 px-5 py-4 text-sm leading-relaxed text-ink-700">
            受影響的不僅是長者本人，還包括需要代為辦理事務的家庭成員，以及難以觸達基層的公共服務體系。
          </p>
          <p className="mt-3 text-xs text-ink-500">
            數據來源：{' '}
            <a
              href="https://www.click2macao.com/2025/11/11/danga-8/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink-300 underline-offset-2 hover:text-warm-700"
            >
              當少子化遇上老齡化（Click2Macao）
            </a>{' '}
            ·{' '}
            <a
              href="https://www.macaodaily.com/html/2026-01/28/content_1885948.htm"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink-300 underline-offset-2 hover:text-warm-700"
            >
              應重視澳門人口增長問題（澳門日報）
            </a>
          </p>
        </div>

        {/* ③ 現有方案的不足 */}
        <div ref={gapsRef} className="reveal mt-14">
          <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-ink-950 sm:text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-black text-warm-300">
              ③
            </span>
            現有方案的不足
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {GAPS.map((gap) => (
              <div
                key={gap.title}
                className="flex gap-4 rounded-2xl border border-ink-100 bg-paper p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-xl">
                  {gap.icon}
                </span>
                <div>
                  <h4 className="font-bold text-ink-900">{gap.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{gap.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-500">
            覆蓋率數據來源：{' '}
            <a
              href="https://www.safp.gov.mo/static/2024/08/13/f5d11e8e-f0d4-4be0-ada9-85e341c667ab.pdf"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink-300 underline-offset-2 hover:text-warm-700"
            >
              澳門「助老」智慧平台設計研究（SAFP）
            </a>
          </p>
        </div>

        {/* ④ 破局點 */}
        <div
          ref={breakthroughRef}
          className="reveal relative mt-14 overflow-hidden rounded-3xl bg-ink-950 p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-warm-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-ink-500/25 blur-3xl"
          />
          <div className="relative">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-warm-500 text-sm font-black text-ink-950">
              ④
            </span>
            <h3 className="mt-5 font-serif text-2xl font-black leading-snug text-cream sm:text-3xl">
              我們的破局點：不是強迫長者「學用手機」，
              <br className="hidden sm:block" />
              而是<span className="text-warm-400">讓科技適應人</span>。
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-200 sm:text-base">
              用長者最熟悉的媒介（電話）和最自然的語言（粵語口語）作為入口——零學習成本。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
