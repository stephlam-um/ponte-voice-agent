import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

const GAPS = [
  { title: '入口分散', description: '服務入口、表格和部門流程各自存在，使用者需要先知道去哪裡。', icon: 'network' as const },
  { title: '流程難以跟進', description: '完成一次查詢或申請不只是填表，還包括理解資料、下一步和結果。', icon: 'workflow' as const },
  { title: '需要有人接手', description: '遇到不確定或高風險情況時，系統應該清楚停下並保留後續處理路徑。', icon: 'shield' as const },
]

export default function Problem() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="problem" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="THE GAP" title="公共服務數碼化，不代表每個人都能輕鬆使用" description="Ponte 從長者的任務出發，把分散的入口整理成可理解、可追蹤、需要時可交由人接手的流程。" />
        <div ref={ref} className="reveal mt-14 grid gap-6 lg:grid-cols-[1.05fr_1.95fr]">
          <div className="rounded-3xl bg-ink-950 p-8 text-cream shadow-xl sm:p-10"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-400/15 text-warm-300"><Icon name="spark" /></span><h3 className="mt-6 font-serif text-2xl font-black leading-snug sm:text-3xl">不是再加一個 App，<br />而是少一層不必要的理解成本。</h3><p className="mt-5 text-sm leading-relaxed text-ink-200 sm:text-base">使用者可以先說出自己的生活需要，再由 Ponte 協助找出服務、整理資料和追蹤下一步。</p></div>
          <div className="grid gap-4 sm:grid-cols-3">{GAPS.map((gap) => <article key={gap.title} className="rounded-3xl border border-ink-100 bg-paper p-6 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-50 text-ink-700"><Icon name={gap.icon} /></span><h3 className="mt-5 font-serif text-xl font-bold text-ink-950">{gap.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-600">{gap.description}</p></article>)}</div>
        </div>
      </div>
    </section>
  )
}
