import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

const PRINCIPLES = [
  { title: '變更前明確確認', description: '建立模擬預約等會造成變更的操作，先展示內容，等待使用者確認。', icon: 'check' as const },
  { title: 'LLM 不直接控制服務', description: 'LLM 協助理解需求；workflow 和下游服務由 Middleware 與固定 MCP 工具控制。', icon: 'lock' as const },
  { title: '錯誤可以恢復', description: '可恢復錯誤會保留任務與已知資料，提供 retry、補充資料或安全替代方案。', icon: 'workflow' as const },
  { title: '資料只供展示', description: '所有預約、計劃和活動資料都是 mock data，請勿輸入真實個人或醫療資料。', icon: 'shield' as const },
]

export default function TrustAndSafety() {
  const ref = useReveal<HTMLDivElement>()
  return <section id="trust" className="scroll-mt-20 bg-gradient-to-b from-cream via-warm-50 to-cream py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="TRUST BY DESIGN" title="可信，不是多一個口號，而是流程上的限制" description="Ponte 把人看得懂、系統做得到和出錯時可以回來，放在同一個設計裡。" /><div ref={ref} className="reveal mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{PRINCIPLES.map((principle) => <article key={principle.title} className="rounded-3xl border border-ink-100 bg-paper p-6 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-warm-300"><Icon name={principle.icon} /></span><h3 className="mt-5 font-serif text-xl font-bold text-ink-950">{principle.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-600">{principle.description}</p></article>)}</div></div></section>
}
