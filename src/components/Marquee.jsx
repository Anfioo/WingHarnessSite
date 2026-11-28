import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Marquee.css'

export default function Marquee({ items, reverse = false, className = '' }) {
  const trackRef = useRef(null)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      const loop = gsap.to(trackRef.current, { xPercent: reverse ? 0 : -50, duration: 28, ease: 'none', repeat: -1 })
      const state = { scale: reverse ? -1 : 1 }
      const trigger = ScrollTrigger.create({ trigger: document.documentElement, start: 'top top', end: 'bottom bottom', onUpdate: (self) => { state.scale = (reverse ? -1 : 1) + gsap.utils.clamp(-4, 4, self.getVelocity() / 700) } })
      const recover = () => { state.scale += ((reverse ? -1 : 1) - state.scale) * 0.08; loop.timeScale(state.scale) }
      gsap.ticker.add(recover)
      return () => { gsap.ticker.remove(recover); trigger.kill(); loop.kill() }
    }, trackRef)
    return () => context.revert()
  }, [reverse])
  const content = items.map((item) => <span key={item} className="marquee__item">{item}<i aria-hidden="true" /></span>)
  return <div className={`marquee ${className}`} role="img" aria-label={items.join(' · ')}><div ref={trackRef} className="marquee__track">{content}<span aria-hidden="true">{content}</span></div></div>
}
