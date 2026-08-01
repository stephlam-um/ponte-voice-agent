import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

const SHORT_TERM = [
  {
    title: '打磨出第一款可用的產品原型',
    desc: '完成粵語語音對話 + 醫療預約、回收導航兩大高頻場景的端到端演示。',
  },
  {
    title: '驗證市場可行性',
    desc: '透過長者試點訪談與現場演示，收集首批真實用戶反饋，驗證「純語音入口」的接受度。',
  },
  {
    title: '建立團隊協作默契',
    desc: '在限時高壓下跑通產品、技術、市場三條線的協作流程，為後續創業打基礎。',
  },
  {
    title: '衝擊賽事認可',
    desc: '爭取最佳創意／最佳技術等獎項，獲得評委與投資人的專業反饋。',
  },
]

const LONG_TERM = [
  {
    title: '做成一家可持續的 Startup',
    desc: '團隊承諾長期維護並迭代產品，不止於比賽作品。',
  },
  {
    title: '從試點走向規模化',
    desc: '先與街坊會、長者服務機構合作落地社區試點，再逐步接駁更多政府服務（透過 MCP 工具層低成本擴展）。',
  },
  {
    title: '成為澳門「樂齡科技」的標杆',
    desc: '響應特區政府應對人口老齡化與「樂齡科技」政策方向，讓「聆澳 Ponte」成為長者融入智慧城市的默認入口。',
  },
  {
    title: '沉澱城市記憶資產',
    desc: '讓「街巷故事庫」持續增長，成為澳門可傳承的文化數字資產。',
  },
]

function GoalList({
  items,
  markerClass,
}: {
  items: { title: string; desc: string }[]
  markerClass: string
}) {
  return (
    <ol className="mt-8 space-y-6">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-4">
          <span className="flex flex-col items-center">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black ${markerClass}`}
            >
              {i + 1}
            </span>
            {i < items.length - 1 && <span className="mt-2 w-px flex-1 bg-ink-200/70" />}
          </span>
          <div className="pb-1">
            <h4 className="font-bold leading-snug text-ink-950">{item.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Goals() {
  const leftRef = useReveal<HTMLDivElement>()
  const rightRef = useReveal<HTMLDivElement>()

  return (
    <section id="goals" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="OUR GOALS"
          title="團隊參賽目標"
          description="短期全力以赴，長期深耕澳門——這不只是一場比賽，更是一次創業的起點。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* 短期目標 */}
          <div
            ref={leftRef}
            className="reveal rounded-3xl border border-ink-100 bg-paper p-8 shadow-sm sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-100 text-2xl">
                🏁
              </span>
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-ink-500">SHORT TERM</span>
                <h3 className="font-serif text-2xl font-black text-ink-950">短期目標</h3>
              </div>
              <span className="ml-auto rounded-full bg-ink-100 px-3 py-1 text-xs font-bold text-ink-700">
                賽事期間
              </span>
            </div>
            <GoalList
              items={SHORT_TERM}
              markerClass="bg-ink-900 text-warm-300"
            />
          </div>

          {/* 長期願景 */}
          <div
            ref={rightRef}
            className="reveal relative overflow-hidden rounded-3xl bg-ink-950 p-8 shadow-xl sm:p-10"
            style={{ transitionDelay: '130ms' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-warm-500/15 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warm-400/15 text-2xl">
                  🌉
                </span>
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-ink-300">LONG TERM</span>
                  <h3 className="font-serif text-2xl font-black text-cream">長期願景</h3>
                </div>
                <span className="ml-auto rounded-full bg-warm-400/15 px-3 py-1 text-xs font-bold text-warm-300">
                  賽事之後
                </span>
              </div>
              <ol className="mt-8 space-y-6">
                {LONG_TERM.map((item, i) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex flex-col items-center">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warm-500 text-xs font-black text-ink-950">
                        {i + 1}
                      </span>
                      {i < LONG_TERM.length - 1 && (
                        <span className="mt-2 w-px flex-1 bg-ink-700/70" />
                      )}
                    </span>
                    <div className="pb-1">
                      <h4 className="font-bold leading-snug text-cream">{item.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-300">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
