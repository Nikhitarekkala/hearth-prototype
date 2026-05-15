// Minimal, line-style icons. 20×20 viewport, stroke-based, currentColor.
// Kept in one file so every screen reads from the same set.

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function FlameMark({ size = 28, color = 'var(--terracotta)' }) {
  // The Hearth brand mark: a stylized flame in a soft circle.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="15.25" fill="var(--terracotta-glow)" />
      <path
        d="M16 7.5c.5 2.6 2 3.7 3.5 5.4 1.6 1.8 2.5 3.4 2.5 5.5a6 6 0 1 1-12 0c0-1.4.4-2.5 1.2-3.5.7.8 1.6 1.2 2.4 1.2-.4-2.1.1-4.5 2.4-8.6Z"
        fill={color}
      />
    </svg>
  )
}

export const IconHome = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 9 10 3.5 16.5 9v7.5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V9Z" />
    <path d="M8 17.5v-5h4v5" />
  </svg>
)

export const IconPipeline = (p) => (
  // Stacked horizontal bars suggesting forecast lanes
  <svg {...base} {...p}>
    <path d="M3 5h10" />
    <path d="M3 10h14" />
    <path d="M3 15h7" />
    <circle cx="15" cy="5" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="17" cy="10" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none" />
  </svg>
)

export const IconScenarios = (p) => (
  // Branching paths
  <svg {...base} {...p}>
    <path d="M4 4v4a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v2" />
    <circle cx="4" cy="3.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="16" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
    <path d="M4 11v5" />
    <circle cx="4" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
  </svg>
)

export const IconGoals = (p) => (
  // Target / concentric
  <svg {...base} {...p}>
    <circle cx="10" cy="10" r="7" />
    <circle cx="10" cy="10" r="3.5" />
    <circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const IconInsights = (p) => (
  // Spark / waveform
  <svg {...base} {...p}>
    <path d="M3 13.5 6.5 8l3 4 3-7 4.5 9.5" />
  </svg>
)

export const IconSettings = (p) => (
  <svg {...base} {...p}>
    <circle cx="10" cy="10" r="2.5" />
    <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4" />
  </svg>
)

export const IconInfo = (p) => (
  <svg {...base} {...p}>
    <circle cx="10" cy="10" r="7" />
    <path d="M10 9v4.5" />
    <circle cx="10" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
)

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </svg>
)

export const IconArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" />
  </svg>
)

export const IconPlus = (p) => (
  <svg {...base} {...p}>
    <path d="M10 4v12M4 10h12" />
  </svg>
)

export const IconRecurring = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 9.5a5.5 5.5 0 0 1 10-2" />
    <path d="m12 5 2.5 2.5L17 5" />
    <path d="M15.5 10.5a5.5 5.5 0 0 1-10 2" />
    <path d="m8 15-2.5-2.5L3 15" />
  </svg>
)

export const IconDragHandle = (p) => (
  <svg {...base} {...p}>
    <circle cx="8" cy="5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="8" cy="10" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="10" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="8" cy="15" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="15" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const FlameGlyph = ({ size = 20, color = 'var(--terracotta)' }) => (
  // The flame without the circle backdrop — for inline use in body text.
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 4c.5 2.5 2 3.6 3.5 5.2 1.6 1.8 2.5 3.4 2.5 5.5a6 6 0 1 1-12 0c0-1.4.4-2.5 1.2-3.5.7.8 1.6 1.2 2.4 1.2-.4-2.1.1-4.5 2.4-8.4Z"
      fill={color}
    />
  </svg>
)

export const IconArrowDown = (p) => (
  <svg {...base} {...p}>
    <path d="M10 4v12M5.5 11.5 10 16l4.5-4.5" />
  </svg>
)

export const IconArrowUp = (p) => (
  <svg {...base} {...p}>
    <path d="M10 16V4M5.5 8.5 10 4l4.5 4.5" />
  </svg>
)
