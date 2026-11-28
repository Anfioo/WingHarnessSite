import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const variants = {
  up: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
  inset: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
  wipe: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
}

export default function MaskReveal({ children, variant = 'up', className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const element = ref.current
    if (!element) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(element, { clipPath: 'none', clearProps: 'opacity,transform' })
      return undefined
    }
    const context = gsap.context(() => {
      gsap.fromTo(element,
        { clipPath: variants[variant] ?? variants.up, y: variant === 'inset' ? 12 : 0, opacity: 0.2 },
        { clipPath: 'none', y: 0, opacity: 1, duration: variant === 'wipe' ? 1.15 : 0.9, ease: 'power4.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } },
      )
    }, element)
    return () => context.revert()
  }, [variant])
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>
}
