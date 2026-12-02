import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Preloader({ onComplete }) {
  const root = useRef(null)
  const countRef = useRef(null)
  const barRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) {
      onCompleteRef.current?.()
      return undefined
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const counter = { v: 0 }

    const ctx = gsap.context(() => {
      gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = originalOverflow
          gsap.set(root.current, { display: 'none' })
          ScrollTrigger.refresh()
          onCompleteRef.current?.()
        },
      })
        .to(counter, {
          v: 100,
          duration: 1.2,
          ease: 'power2.inOut',
          snap: { v: 1 },
          onUpdate: () => {
            if (countRef.current) {
              countRef.current.textContent = String(counter.v).padStart(3, '0')
            }
          },
        }, 0)
        .to(barRef.current, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0)
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.15')
    }, root)

    return () => {
      ctx.revert()
      document.body.style.overflow = originalOverflow
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div ref={root} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg text-fg">
      <img
        src="/logo.svg"
        alt=""
        className="mb-8 size-16 rounded-[22%] object-contain md:size-20"
        style={{ filter: 'var(--logo-filter)' }}
      />
      <span className="mb-6 font-mono text-[0.65rem] uppercase tracking-[0.45em] text-muted">
        WingHarness
      </span>
      <span ref={countRef} className="font-sans text-6xl font-bold tabular-nums md:text-8xl">
        000
      </span>
      <div className="mt-8 h-px w-40 overflow-hidden bg-line md:w-60">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-fg" />
      </div>
    </div>
  )
}
