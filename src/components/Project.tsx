import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

const FEATURES = [
  {
    icon: '📞',
    tag: 'IVR 熱線',
    title: '純語音辦事',
    desc: '長者撥打電話、用粵語口語即可完成醫療預約、證件查詢、交通與天氣查詢，無需識字、無需裝 App、無需上網。',
    principle: '設計原則：字大、聲響、步驟少',
  },
  {
    icon: '🎙️',
    tag: '城市記憶',
    title: 'AI 口述記憶庫',
    desc: '長者與手藝人只需「講」，AI 自動將口述轉文字、標記地點與年代、分類歸檔，生成可傳承的「街巷故事」。',
    principle: '讓城市記憶規模化保存',
  },
  {
    icon: '♻️',
    tag: '綠色社區',
    title: '回收 AI 導航',
    desc: '講一句「我要丟玻璃」，AI 即時告知就近回收點、開放時間與可換回饋，讓環保政策真正落地到社區。',
    principle: '問一句就有答案',
  },
]

const DIALOGUE = [
  {
    speaker: 'ponte' as const,
    text: '你好，這裡是聆澳 Ponte，請問有什麼可以幫到你？',
    note: '長者撥打熱線，AI 以粵語問候',
  },
  {
    speaker: 'elder' as const,
    text: '我想約下星期去塔石衛生中心睇醫生。',
    note: '長者用粵語口語說出需求',
  },
  {
    speaker: 'ponte' as const,
    text: '請問你想約上午還是下午？',
    note: 'AI 確認時段',
  },
  {
    speaker: 'elder' as const,
    text: '上午。',
    note: '',
  },
  {
    speaker: 'ponte' as const,
    text: '搞掂！已幫你約咗下星期三上午十點，記得帶身份證。',
    note: 'AI 完成預約並口述確認',
  },
]

function FeatureCard({ feature, index }: { feature: (typeof FEATURES)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className="reveal group rounded-3xl border border-ink-700/50 bg-ink-900/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-warm-500/50 hover:bg-ink-900"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ink-700 to-ink-800 text-3xl shadow-lg ring-1 ring-ink-600/50 transition-transform duration-300 group-hover:scale-110">
        {feature.icon}
      </div>
      <span className="mt-5 inline-block rounded-full bg-warm-400/15 px-2.5 py-0.5 text-xs font-bold text-warm-300">
        {feature.tag}
      </span>
      <h3 className="mt-2.5 font-serif text-xl font-bold text-cream">{feature.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-300">{feature.desc}</p>
      <p className="mt-4 border-t border-ink-700/60 pt-3.5 text-xs font-bold text-warm-400">
        ✦ {feature.principle}
      </p>
    </div>
  )
}

export default function Project() {
  const introRef = useReveal<HTMLDivElement>()
  const flowRef = useReveal<HTMLDivElement>()

  return (
    <section id="project" className="scroll-mt-20 bg-ink-950 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="OUR PROJECT"
          title="參賽項目：聆澳 Ponte"
          description="全民數字助手——一個讓長者「打電話、講粵語」就能查資訊、做預約、尋求幫助的語音 AI 公共服務平台。"
        />

        {/* 產品定位引言 */}
        <div
          ref={introRef}
          className="reveal mx-auto mt-10 max-w-3xl rounded-3xl border border-ink-700/60 bg-ink-900/60 p-7 text-center sm:p-9"
        >
          <p className="font-serif text-xl font-bold leading-relaxed text-cream sm:text-2xl">
            「不是強迫長者學用手機，
            <br />
            而是<span className="text-warm-400">讓科技適應人</span>。」
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-300">
            用長者最熟悉的媒介（電話）和最自然的語言（粵語口語）作為入口——零學習成本。
          </p>
        </div>

        {/* 三大核心功能 */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* 使用流程：對話示範 */}
        <div ref={flowRef} className="reveal mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-warm-400/15 px-3.5 py-1.5 text-xs font-bold tracking-[0.2em] text-warm-300">
              使用流程示範
            </span>
            <h3 className="mt-4 font-serif text-2xl font-black text-cream sm:text-3xl">
              以「預約睇醫生」為例
            </h3>
            <p className="mt-3 text-sm text-ink-300">一通電話，四句對話，預約搞掂。</p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-[2rem] border border-ink-700/60 bg-ink-900/80 p-5 shadow-2xl sm:p-8">
            {/* 電話頂欄 */}
            <div className="mb-6 flex items-center gap-3 border-b border-ink-700/60 pb-5">
              <img
                src="/小澳logo.webp"
                alt="小澳 Ponte"
                className="h-11 w-11 rounded-full object-cover ring-2 ring-warm-400/60"
              />
              <div>
                <p className="text-sm font-bold text-cream">聆澳 Ponte 熱線</p>
                <p className="flex items-center gap-1.5 text-xs text-ink-300">
                  <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  粵語語音 AI · 通話中
                </p>
              </div>
              <span className="ml-auto rounded-full bg-ink-800 px-3 py-1 text-xs font-bold text-ink-300">
                📞 免費熱線
              </span>
            </div>

            {/* 對話氣泡 */}
            <div className="space-y-5">
              {DIALOGUE.map((line, i) => {
                const isPonte = line.speaker === 'ponte'
                return (
                  <div key={i} className={`flex ${isPonte ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] ${isPonte ? '' : 'text-right'}`}>
                      <div
                        className={`inline-block rounded-2xl px-4.5 py-3 text-left text-sm leading-relaxed shadow-md ${
                          isPonte
                            ? 'rounded-tl-sm bg-ink-700/80 text-cream ring-1 ring-ink-600/40'
                            : 'rounded-tr-sm bg-warm-500 text-ink-950'
                        }`}
                      >
                        {line.text}
                      </div>
                      {line.note && (
                        <p className="mt-1.5 text-xs text-ink-400">{line.note}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="mt-7 rounded-2xl bg-emerald-500/10 px-4 py-3 text-center text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/25">
              ✓ 全程無需識字、無需裝 App、無需上網
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
