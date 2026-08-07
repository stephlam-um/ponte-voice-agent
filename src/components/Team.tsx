import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

interface Member {
  name: string
  role: string
  bio: string
  initial: string
  gradient: string
  isLeader?: boolean
}

const MEMBERS: Member[] = [
  { name: 'Stephen', role: '隊長 / Product Lead', bio: '澳門大學計算機科學四年級，負責產品規劃、技術整合與專案管理，推動 Ponte 從概念快速落地。', initial: 'S', gradient: 'from-warm-400 to-warm-600', isLeader: true },
  { name: 'Bill', role: 'CTO', bio: '清華大學計算機科學與技術碩士，專注語音 AI、Agent 系統與 MCP 開發，負責整體技術架構與系統安全。', initial: 'B', gradient: 'from-ink-400 to-ink-700' },
  { name: 'Harry', role: 'Business & Strategy', bio: '具國際金融與貿易背景，負責商業模式、市場分析與可持續發展策略，推動 Ponte 與本地服務夥伴合作。', initial: 'H', gradient: 'from-ink-500 to-ink-800' },
  { name: '興治', role: 'CMO / User Operations', bio: '澳門大學傳播學四年級，精通粵語並熟悉社區文化，負責市場推廣、用戶研究與社區營運。', initial: '興', gradient: 'from-warm-500 to-ink-600' },
]

export default function Team() {
  return <section id="team" className="scroll-mt-20 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="MEXUS TEAM" title="Mexus 團隊：把產品、技術和社區放在一起" description="聆澳 Ponte 是 Mexus 團隊打造的公共服務自然語言入口；我們相信，長者友善的科技要同時聽得懂需求、做得到流程，也貼近本地生活。" /><div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{MEMBERS.map((member, index) => <MemberCard key={member.name} member={member} index={index} />)}</div></div></section>
}

function MemberCard({ member, index }: { member: Member; index: number }) {
  const ref = useReveal<HTMLDivElement>()
  return <article ref={ref} className={`reveal group relative flex flex-col rounded-3xl border bg-paper p-7 shadow-sm transition-shadow duration-200 hover:shadow-xl ${member.isLeader ? 'border-warm-400/70 ring-1 ring-warm-400/40' : 'border-ink-100'}`} style={{ transitionDelay: `${index * 90}ms` }}>
    {member.isLeader && <span className="absolute -top-3 left-6 flex min-h-7 items-center gap-1 rounded-full bg-warm-500 px-3 text-xs font-bold text-ink-950 shadow-md"><Icon name="spark" className="h-3.5 w-3.5" />隊長</span>}
    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br font-serif text-2xl font-black text-paper shadow-md ${member.gradient}`}>{member.initial}</div>
    <h3 className="mt-5 font-serif text-xl font-bold text-ink-950">{member.name}</h3><p className={`mt-1.5 inline-block w-fit rounded-full px-2.5 py-1 text-xs font-bold ${member.isLeader ? 'bg-warm-100 text-warm-800' : 'bg-ink-100 text-ink-700'}`}>{member.role}</p><p className="mt-4 text-sm leading-relaxed text-ink-600">{member.bio}</p>
  </article>
}
