import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import DemoJourneys from './DemoJourneys'

describe('DemoJourneys', () => {
  it('shows only the four implemented journeys', () => {
    render(<DemoJourneys />)
    expect(screen.getAllByRole('article')).toHaveLength(4)
    expect(screen.queryByText(/回收 AI 導航|城市記憶|天氣查詢/)).not.toBeInTheDocument()
  })
})
