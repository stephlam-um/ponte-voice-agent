import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

const LAYERS = [
  { title: 'Browser interface', label: '使用者入口', description: '提供文字輸入、瀏覽器語音能力、任務卡和結果檢視。', icon: 'monitor' as const },
  { title: 'Middleware', label: '流程控制層', description: '理解任務、保留狀態、處理確認與 recovery，讓操作可追蹤。', icon: 'workflow' as const },
  { title: 'MCP tool registry', label: '固定工具註冊表', description: '用固定且受控的工具接駁下游服務，不讓模型直接呼叫服務。', icon: 'network' as const },
  { title: 'Mock services', label: '展示用服務', description: '模擬醫療、一戶通和社會福利服務的資料與結果。', icon: 'shield' as const },
]

export default function Architecture() {
  const ref = useReveal<HTMLOListElement>()
  return <section id="architecture" className="scroll-mt-20 bg-ink-950 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading dark eyebrow="ARCHITECTURE" title="從瀏覽器到 mock service，每一層都有責任" description="Ponte 將互動入口、流程控制、工具註冊和展示用服務分開，讓邊界更容易理解和檢查。" /><ol ref={ref} className="reveal mt-14 grid gap-4 lg:grid-cols-4">{LAYERS.map((layer, index) => <li key={layer.title} className="relative rounded-3xl border border-ink-700/70 bg-ink-900/70 p-7"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warm-400/15 text-warm-300"><Icon name={layer.icon} /></span><span className="font-serif text-4xl font-black text-ink-700">0{index + 1}</span></div><p className="mt-6 text-xs font-bold tracking-[0.15em] text-warm-300">{layer.label}</p><h3 className="mt-2 font-serif text-xl font-bold text-cream">{layer.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-300">{layer.description}</p>{index < LAYERS.length - 1 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden text-warm-400 lg:block"><Icon name="arrow" /></span>}</li>)}</ol></div></section>
}
