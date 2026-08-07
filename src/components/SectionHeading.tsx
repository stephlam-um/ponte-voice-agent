import { useReveal } from '../hooks/useReveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  dark?: boolean
}

export default function SectionHeading({ eyebrow, title, description, dark = false }: SectionHeadingProps) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div ref={ref} className="reveal mx-auto max-w-2xl text-center">
      <span
        className={`inline-block rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.2em] ${
          dark ? 'bg-warm-400/15 text-warm-300' : 'bg-ink-100 text-ink-600'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-5 font-serif text-3xl font-black leading-snug sm:text-4xl ${
          dark ? 'text-cream' : 'text-ink-950'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-sm leading-relaxed sm:text-base ${dark ? 'text-ink-200' : 'text-ink-600'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
