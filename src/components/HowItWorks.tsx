import SectionHeading from './SectionHeading'
import Icon from './Icon'

const STEPS = [
  { no: '01', title: '說出或輸入需求', description: '在瀏覽器使用語音或文字，直接講出想查詢或辦理的事情。', icon: 'mic' as const },
  { no: '02', title: '建立任務', description: 'Ponte 理解需求，整理成一張可查看進度的任務卡。', icon: 'workflow' as const },
  { no: '03', title: '執行受控 workflow', description: 'Middleware 透過固定 MCP 工具註冊表，按預設流程使用 mock service。', icon: 'lock' as const },
  { no: '04', title: '結果與確認', description: '顯示結果和下一步；造成變更的操作先要求明確確認。', icon: 'check' as const },
]

export default function HowItWorks() {
  return <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="HOW IT WORKS" title="每一步都看得見，重要操作先問你" description="Ponte 將自然語言入口接到可控、可恢復、可追蹤的任務流程。" /><ol className="mt-14 grid gap-5 md:grid-cols-4">{STEPS.map((step, index) => <li key={step.no} className="relative rounded-3xl border border-ink-100 bg-paper p-6 shadow-sm md:pt-7"><div className="flex items-center justify-between"><span className="font-serif text-3xl font-black text-ink-200">{step.no}</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-100 text-warm-700"><Icon name={step.icon} /></span></div><h3 className="mt-6 font-serif text-xl font-bold text-ink-950">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-600">{step.description}</p>{index < STEPS.length - 1 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden text-ink-300 md:block"><Icon name="arrow" /></span>}</li>)}</ol></div></section>
}
