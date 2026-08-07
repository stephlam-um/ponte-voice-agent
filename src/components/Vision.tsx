import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

const DIRECTIONS = [
  '透過受控 MCP 層，逐步接駁更多已驗證的公共服務整合。',
  '與社區和服務機構進行小規模試點，從真實任務中改善可理解性。',
  '保留確認、恢復、收據和人工接手等邊界，再擴大服務範圍。',
]

export default function Vision() {
  const ref = useReveal<HTMLDivElement>()
  return <section id="vision" className="scroll-mt-20 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="WHAT IS NEXT" title="先把一條路走穩，再連結更多服務" description="這是 Ponte 的近期期望，不是把未完成的整合說成現在已經上線。" /><div ref={ref} className="reveal mx-auto mt-14 grid max-w-4xl gap-8 rounded-3xl border border-ink-100 bg-paper p-8 shadow-sm sm:p-10 lg:grid-cols-[0.8fr_1.2fr]"><div><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900 text-warm-300"><Icon name="spark" /></span><p className="mt-6 text-sm font-bold tracking-[0.16em] text-ink-500">PLANNED DIRECTION</p><h3 className="mt-3 font-serif text-3xl font-black leading-snug text-ink-950">受控擴展，社區共建</h3></div><ul className="space-y-5">{DIRECTIONS.map((direction) => <li key={direction} className="flex gap-3 text-base leading-relaxed text-ink-700"><Icon name="check" className="mt-1 shrink-0 text-warm-600" /><span>{direction}</span></li>)}</ul></div></div></section>
}
