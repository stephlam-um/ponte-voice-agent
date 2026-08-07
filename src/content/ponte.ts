export const LIVE_DEMO_URL = 'https://ponte-8k6h.onrender.com/'
export const GITHUB_URL = 'https://github.com/ProjectMexus/ponte-intro'
export const DEMO_REPO_URL = 'https://github.com/ProjectMexus/Ponte-Voice-Agent'

export type Journey = {
  title: string
  description: string
  prompt: string
  kind: 'read' | 'write'
  conversation: {
    user: string
    assistant: string
  }
  mcpTools: string[]
  confirmation: string
}

export const JOURNEYS: Journey[] = [
  {
    title: '醫療預約查詢',
    description: '查看模擬覆診的服務、日期、時間、地點和狀態。',
    prompt: '我想查詢自己的醫療預約',
    kind: 'read',
    conversation: {
      user: '我想查詢自己的醫療預約',
      assistant: '我幫你查詢目前的模擬預約，稍等一下。',
    },
    mcpTools: ['medical.get_my_appointments'],
    confirmation: '只讀查詢，不會修改資料。',
  },
  {
    title: '醫療服務預約',
    description: '選擇服務和時段，確認後建立模擬預約。',
    prompt: '我想預約醫療服務',
    kind: 'write',
    conversation: {
      user: '我想預約醫療服務',
      assistant: '我會先找可用服務和時段；建立預約前會先請你確認。',
    },
    mcpTools: ['medical.list_appointment_services', 'medical.search_appointment_slots', 'medical.create_appointment'],
    confirmation: 'medical.create_appointment 會在確認後才執行。',
  },
  {
    title: '現金分享計劃',
    description: '查詢模擬的一戶通計劃摘要。',
    prompt: '我想查現金分享計劃',
    kind: 'read',
    conversation: {
      user: '我想查現金分享計劃',
      assistant: '我幫你整理模擬的一戶通計劃摘要。',
    },
    mcpTools: ['one_account.get_cash_sharing_plan'],
    confirmation: '只讀查詢，不會修改資料。',
  },
  {
    title: '長者文娛活動',
    description: '搜尋可參加的長者活動。',
    prompt: '我想找長者文娛活動',
    kind: 'read',
    conversation: {
      user: '我想找長者文娛活動',
      assistant: '我幫你搜尋目前可參加的模擬活動。',
    },
    mcpTools: ['one_account.search_elderly_activities'],
    confirmation: '目前展示搜尋結果；報名等變更操作需要另行確認。',
  },
]
