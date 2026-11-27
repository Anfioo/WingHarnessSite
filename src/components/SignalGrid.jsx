import './SignalGrid.css'

const DEFAULT_DOTS = 22

const seededValue = (index, salt, seed) => {
  const value = Math.sin((index + 1) * (12.9898 + salt * 78.233) + seed * 19.19) * 43758.5453
  return value - Math.floor(value)
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const finite = (value, fallback) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

/**
 * SignalGrid — a pure-CSS decorative layer: faint grid, scanlines and breathing dots.
 *
 * Place it inside a positioned parent that also isolates stacking, then lay content on top:
 *
 *   <section className="relative isolate">
 *     <SignalGrid />
 *     <div className="relative">…</div>
 *   </section>
 *
 * The layer never receives pointer events. It defaults to `z-index: -1` so content stays on
 * top; pass `zIndex={0}` (and raise the content yourself) when the parent has its own
 * background that would otherwise cover a negative layer. Animations stop under
 * `prefers-reduced-motion: reduce`.
 */
export default function SignalGrid({
  className = '',
  style,
  dotCount = DEFAULT_DOTS,
  accent = 'var(--fg)',
  gridSize = 42,
  opacity = 0.36,
  seed = 0,
  scan = true,
  zIndex = -1,
  ...rest
}) {
  const count = clamp(Math.round(finite(dotCount, DEFAULT_DOTS)), 0, 48)
  const seedValue = finite(seed, 0)
  const dots = Array.from({ length: count }, (_, index) => ({
    left: `${Math.round((8 + seededValue(index, 1, seedValue) * 84) * 10) / 10}%`,
    top: `${Math.round((8 + seededValue(index, 2, seedValue) * 84) * 10) / 10}%`,
    delay: `${Math.round(seededValue(index, 3, seedValue) * 360) / 100}s`,
    duration: `${(3.8 + seededValue(index, 4, seedValue) * 4.2).toFixed(2)}s`,
    scale: (0.65 + seededValue(index, 5, seedValue) * 0.8).toFixed(2),
  }))

  return (
    <div
      className={`signal-grid${className ? ` ${className}` : ''}`}
      style={{
        '--signal-grid-size': `${Math.max(18, finite(gridSize, 42))}px`,
        '--signal-grid-accent': accent,
        '--signal-grid-opacity': clamp(finite(opacity, 0.36), 0, 1),
        '--signal-grid-z': finite(zIndex, -1),
        ...style,
      }}
      aria-hidden="true"
      data-scan={scan ? 'on' : 'off'}
      {...rest}
    >
      <span className="signal-grid__wash" />
      <span className="signal-grid__scan" />
      <span className="signal-grid__dots">
        {dots.map((dot, index) => (
          <span
            className="signal-grid__dot"
            key={index}
            style={{
              '--dot-left': dot.left,
              '--dot-top': dot.top,
              '--dot-delay': dot.delay,
              '--dot-duration': dot.duration,
              '--dot-scale': dot.scale,
            }}
          />
        ))}
      </span>
    </div>
  )
}
