import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

interface Member {
  name: string
  role: string
  bio: string
  initial: string
  gradient: string
  isLeader?: boolean
}

const MEMBERS: Member[] = [
  {
    name: 'Stephen',
    role: '隊長 / Product Lead',
    bio: '澳門大學計算機科學四年級，Oracle × UMich AI Hackathon 亞軍。負責產品規劃、技術整合與專案管理，推動產品從概念快速落地，並確保符合澳門長者及本地機構需求。',
    initial: 'S',
    gradient: 'from-warm-400 to-warm-600',
    isLeader: true,
  },
  {
    name: 'Bill',
    role: 'CTO',
    bio: '清華大學計算機科學與技術碩士，澳門本地成員。專注語音 AI、Agent 系統與 MCP（Model Context Protocol）開發，負責整體技術架構，確保系統的穩定性、安全性與低延遲。',
    initial: 'B',
    gradient: 'from-ink-400 to-ink-700',
  },
  {
    name: 'Harry',
    role: 'Business & Strategy',
    bio: '北京理工大學國際金融與貿易背景，澳門本地成員。負責商業模式、市場分析與可持續發展策略，推動產品與本地醫療、交通等生態合作。',
    initial: 'H',
    gradient: 'from-ink-500 to-ink-800',
  },
  {
    name: '興治',
    role: 'CMO / User Operations',
    bio: '澳門大學傳播學四年級，精通粵語並熟悉澳門社區文化。負責市場推廣、用戶研究與社區營運，促進產品與長者之間的有效連結。',
    initial: '興',
    gradient: 'from-warm-500 to-ink-600',
  },
]

function MemberCard({ member, index }: { member: Member; index: number }) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal group relative flex flex-col rounded-3xl border bg-paper p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
        member.isLeader ? 'border-warm-400/70 ring-1 ring-warm-400/40' : 'border-ink-100'
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {member.isLeader && (
        <span className="absolute -top-3 left-6 rounded-full bg-warm-500 px-3 py-1 text-xs font-bold text-ink-950 shadow-md">
          👑 隊長
        </span>
      )}

      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br font-serif text-2xl font-black text-paper shadow-md transition-transform duration-300 group-hover:scale-105 ${member.gradient}`}
      >
        {member.initial}
      </div>

      <h3 className="mt-5 font-serif text-xl font-bold text-ink-950">{member.name}</h3>
      <p
        className={`mt-1.5 inline-block w-fit rounded-full px-2.5 py-0.5 text-xs font-bold ${
          member.isLeader ? 'bg-warm-100 text-warm-800' : 'bg-ink-100 text-ink-700'
        }`}
      >
        {member.role}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-ink-600">{member.bio}</p>
    </div>
  )
}

export default function Team() {
  return (
    <section id="team" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="TEAM"
          title="團隊成員"
          description="一支紮根澳門、橫跨產品・技術・商業・營運的隊伍——我們相信，最好的樂齡科技，來自最貼近長者的人。"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MEMBERS.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
