import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('links the primary CTA to the live demo', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /立即體驗/i })).toHaveAttribute('href', 'https://ponte-8k6h.onrender.com/')
  })
})
