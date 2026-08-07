import { useReveal } from '../hooks/useReveal'
import { JOURNEYS, type Journey } from '../content/ponte'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

export default function DemoJourneys() {
  return (
    <section id="services" className="scroll-mt-20 bg-ink-950 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading dark eyebrow="LIVE DEMO" title="四個現在可以體驗的服務旅程" description="先看 Ponte 如何理解一句話，再看它交給哪個固定 MCP 工具。Demo 使用 mock data，寫入操作會在確認後才建立模擬結果。" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">{JOURNEYS.map((journey, index) => <JourneyCard key={journey.title} journey={journey} index={index} />)}</div>
      </div>
    </section>
  )
}

function JourneyCard({ journey, index }: { journey: Journey; index: number }) {
  const ref = useReveal<HTMLElement>()
  const isWrite = journey.kind === 'write'
  return <article ref={ref} className="reveal group rounded-3xl border border-ink-700/60 bg-ink-900/70 p-5 transition-colors duration-200 hover:border-warm-500/50 hover:bg-ink-900 sm:p-7" style={{ transitionDelay: `${index * 80}ms` }}>
    <div className="flex items-start justify-between gap-4"><div><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-700 text-warm-300"><Icon name={isWrite ? 'workflow' : 'text'} /></span><h3 className="mt-5 font-serif text-2xl font-bold text-cream">{journey.title}</h3></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${isWrite ? 'bg-warm-400/15 text-warm-300' : 'bg-ink-700 text-ink-200'}`}>{isWrite ? '需確認後建立' : '只讀查詢'}</span></div>
    <p className="mt-3 text-sm leading-relaxed text-ink-300">{journey.description}</p>

    <div className="mt-6 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="rounded-2xl border border-ink-700 bg-ink-950/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-warm-300"><Icon name="text" className="h-4 w-4" />對話預覽</div>
        <div className="mt-4 space-y-3">
          <div className="ml-5 rounded-2xl rounded-tr-sm bg-ink-700 px-4 py-3 text-sm leading-relaxed text-cream"><span className="mb-1 block text-[0.7rem] font-bold text-ink-300">你</span>「{journey.conversation.user}」</div>
          <div className="mr-5 rounded-2xl rounded-tl-sm border border-ink-700 bg-paper px-4 py-3 text-sm leading-relaxed text-ink-900"><span className="mb-1 block text-[0.7rem] font-bold text-ink-500">Ponte</span>{journey.conversation.assistant}</div>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-700 bg-[#081725] p-4">
        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-warm-300"><Icon name="network" className="h-4 w-4" />受控 MCP 呼叫</div>
        <div className="mt-4 space-y-2 font-mono text-xs leading-relaxed text-ink-200"><p><span className="text-warm-300">method</span> tools/call</p>{journey.mcpTools.map((tool, toolIndex) => <p key={tool}><span className="text-ink-400">{toolIndex + 1}.</span> <span className="text-cream">{tool}</span></p>)}</div>
        <p className="mt-4 border-t border-ink-700 pt-3 text-xs leading-relaxed text-warm-200">{journey.confirmation}</p>
      </div>
    </div>

    <div className="mt-5 rounded-2xl border border-ink-700/80 bg-ink-950/35 p-4"><p className="text-xs font-bold tracking-[0.15em] text-warm-300">可直接試講</p><p className="mt-2 text-base font-medium leading-relaxed text-cream">「{journey.prompt}」</p></div>
  </article>
}
