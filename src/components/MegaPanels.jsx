import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './MegaPanels.css'

const DEFAULT_PANELS = [
  { number: '01', eyebrow: 'Window system', title: '窗口与路由', text: '从窗口生命周期到前端路由，应用的外壳先被整理好。', tags: ['Multi-window', 'Routing'], tone: 'dark' },
  { number: '02', eyebrow: 'Native layer', title: '系统托盘', text: '开机自启、单实例和托盘菜单，都以清晰的 API 暴露给业务。', tags: ['Tray', 'Autostart'], tone: 'light' },
  { number: '03', eyebrow: 'Developer tools', title: '终端与文件', text: 'PTY 终端和文件预览就位，让工具型桌面应用从第一天就能工作。', tags: ['PTY', 'Preview'], tone: 'accent' },
]

export default function MegaPanels({ panels = DEFAULT_PANELS, id = 'architecture' }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.from('.mega-panel', { y: 80, rotate: 2, opacity: 0, duration: 0.9, stagger: 0.16, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } })
      gsap.to('.mega-panel__number', { yPercent: -25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    }, root)
    return () => context.revert()
  }, [])
  return (
    <section ref={root} id={id} className="mega-panels">
      <div className="mega-panels__intro">
        <div><p className="mega-panels__kicker">Architecture / 03</p><h2>基础设施，<br /><em>先于业务就位。</em></h2></div>
        <p>每一张卡片代表一个已经被处理好的工程问题。组合它们，开始构建你的桌面产品。</p>
      </div>
      <div className="mega-panels__grid">
        {panels.map((panel) => <article key={panel.number} className={`mega-panel mega-panel--${panel.tone}`}>
          <div className="mega-panel__top"><span className="mega-panel__number">{panel.number}</span><span className="mega-panel__eyebrow">{panel.eyebrow}</span></div>
          <div className="mega-panel__bottom"><h3>{panel.title}</h3><p>{panel.text}</p><div className="mega-panel__tags">{panel.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </article>)}
      </div>
    </section>
  )
}
