import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './HorizontalDeck.css'

const steps = [
  { code: '01', title: 'Choose', text: '从清晰的窗口和路由结构开始。', label: 'Start with structure' },
  { code: '02', title: 'Compose', text: '组合托盘、终端与文件能力。', label: 'Build the surface' },
  { code: '03', title: 'Ship', text: '把时间留给真正的产品体验。', label: 'Move to product' },
  { code: '04', title: 'Scale', text: '随着业务增长继续扩展基座。', label: 'Stay in control' },
]

export default function HorizontalDeck({ id = 'workflow' }) {
  const root = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return
      const desktop = window.matchMedia('(min-width: 900px)').matches
      if (!desktop) return
      const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth)
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.35}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      gsap.to('.workflow-heading', {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    }, root)
    return () => context.revert()
  }, [])

  return (
    <section ref={root} id={id} className="horizontal-deck">
      <div className="horizontal-deck__intro">
        <p className="horizontal-deck__kicker">Workflow / 04</p>
        <h2 className="workflow-heading">从基座到产品<br /><span>每一步都更快。</span></h2>
        <p className="horizontal-deck__hint">向下滚动，探索 WingHarness 的工作方式</p>
      </div>
      <div ref={track} className="horizontal-deck__track">
        {steps.map((step) => (
          <article key={step.code} className="workflow-card">
            <div className="workflow-card__top"><span>{step.code}</span><span>{step.label}</span></div>
            <div className="workflow-card__content"><h3>{step.title}</h3><p>{step.text}</p></div>
            <div className="workflow-card__line" />
          </article>
        ))}
      </div>
    </section>
  )
}
