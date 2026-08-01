import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

const HIGHLIGHTS = [
  {
    no: '01',
    icon: '🗣️',
    tag: '體驗創新',
    title: '零門檻的純語音入口',
    desc: '以「打電話 + 講粵語」取代「裝 App + 學操作」，長者無需任何新技能即可獲得數字服務，從根本上繞過數字鴻溝。',
  },
  {
    no: '02',
    icon: '🔌',
    tag: '技術創新',
    title: '以 MCP 為骨幹的工具接駁層',
    desc: '採用開放標準 MCP（Model Context Protocol）統一接駁政府預約、交通、天氣、回收等工具，新增服務無需改動 AI 核心，安全、可審計、可共建。',
  },
  {
    no: '03',
    icon: '🤝',
    tag: '模式創新',
    title: '共建式 SaaS + 城市記憶資產',
    desc: '政府、社團、技術團隊三方共建；長者的口述記憶經 AI 規模化沉澱為「街巷故事庫」，既是服務，也是可傳承的城市文化資產。',
  },
]

function HighlightCard({ item, index }: { item: (typeof HIGHLIGHTS)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className="reveal group relative overflow-hidden rounded-3xl border border-ink-100 bg-paper p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-6 font-serif text-[7rem] font-black leading-none text-ink-100/70 transition-colors duration-300 group-hover:text-warm-200/70"
      >
        {item.no}
      </span>

      <div className="relative">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-warm-100 to-warm-200 text-3xl shadow-sm transition-transform duration-300 group-hover:scale-110">
          {item.icon}
        </span>
        <span className="mt-5 inline-block rounded-full bg-ink-900 px-3 py-1 text-xs font-bold text-warm-300">
          {item.tag}
        </span>
        <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-ink-950">{item.title}</h3>
        <p className="mt-3.5 text-sm leading-relaxed text-ink-600">{item.desc}</p>
      </div>
    </div>
  )
}

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="scroll-mt-20 bg-gradient-to-b from-cream via-warm-50 to-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="INNOVATION"
          title="核心亮點與創新點"
          description="從體驗、技術到商業模式，聆澳 Ponte 在三個層面同時破題。"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => (
            <HighlightCard key={item.no} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
