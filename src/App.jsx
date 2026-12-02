import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download04Icon, InformationCircleIcon, Layers01Icon, Home01Icon, BookOpenIcon } from '@hugeicons/core-free-icons'
import BranchedMenu from '@/components/BranchedMenu'
import SwarmCursor from '@/components/SwarmCursor'
import Preloader from '@/components/Preloader'
import HomePage from '@/pages/HomePage'
import DocsHome from '@/pages/docs'
import Demo1 from '@/pages/docs/demo1'
import Demo2 from '@/pages/docs/demo2'
import Demo3 from '@/pages/docs/demo3'
import AboutPage from '@/pages/AboutPage'
import { usePrefersDark } from '@/hooks/usePrefersDark'

const githubUrl = 'https://github.com/Anfioo/WingHarness'

const homeSections = ['home', 'features', 'architecture', 'workflow', 'download']

const menuItems = [
  {
    label: 'WingHarness',
    children: [
      { value: 'home', label: '首页', icon: Home01Icon, route: '/', anchor: 'home' },
      { value: 'features', label: '核心能力', icon: Layers01Icon, route: '/', anchor: 'features' },
      { value: 'architecture', label: '系统架构', icon: Layers01Icon, route: '/', anchor: 'architecture' },
      { value: 'workflow', label: '开发流程', icon: Layers01Icon, route: '/', anchor: 'workflow' },
      { value: 'download', label: '下载', icon: Download04Icon, route: '/', anchor: 'download' },
    ],
  },
  {
    label: '文档',
    children: [
      { value: 'docs', label: '文档首页', icon: BookOpenIcon, route: '/docs' },
      { value: 'docs-demo1', label: 'Demo 1', icon: BookOpenIcon, route: '/docs/demo1' },
      { value: 'docs-demo2', label: 'Demo 2', icon: BookOpenIcon, route: '/docs/demo2' },
      { value: 'docs-demo3', label: 'Demo 3', icon: BookOpenIcon, route: '/docs/demo3' },
      { value: 'about', label: '关于项目', icon: InformationCircleIcon, route: '/about' },
    ],
  },
]

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo.svg" alt="WingHarness" className="size-8 rounded-[9px] object-contain" style={{ filter: 'var(--logo-filter)' }} />
      <span className="text-[15px] font-semibold tracking-tight">WingHarness</span>
    </span>
  )
}

function ThemeToggle({ isDark, toggleTheme }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
      title={isDark ? '浅色模式' : '深色模式'}
      className="inline-flex size-9 items-center justify-center rounded-full border border-line transition-colors hover:border-fg hover:text-fg"
    >
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path
            d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
          <path
            d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  )
}

export default function App() {
  const { isDark, toggleTheme } = usePrefersDark()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const isDocs = location.pathname.startsWith('/docs')
  const isAbout = location.pathname === '/about'
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    if (!isHome) return undefined
    const sections = homeSections
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    if (isDocs) setActiveSection('docs')
    else if (isAbout) setActiveSection('about')
  }, [isDocs, isAbout])

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [location.pathname])

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.35 },
      })
    })
    return () => context.revert()
  }, [])

  const goToAnchor = useCallback((anchor) => {
    document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const jumpTo = useCallback((value, item) => {
    const target = item?.route ?? '/'
    if (target === '/') {
      const anchor = item?.anchor ?? value
      if (location.pathname === '/') {
        setActiveSection(value)
        goToAnchor(anchor)
      } else {
        // 文档/关于 → 首页用新标签页，避免首页重载时的卡顿
        window.open(`/?scroll=${anchor}`, '_blank', 'noopener,noreferrer')
      }
      return
    }
    setActiveSection(value)
    navigate(target)
  }, [location.pathname, navigate, goToAnchor])

  useEffect(() => {
    if (!isHome) return
    const anchor = new URLSearchParams(location.search).get('scroll')
    if (!anchor) return
    const timer = window.setTimeout(() => goToAnchor(anchor), 120)
    return () => window.clearTimeout(timer)
  }, [isHome, location.search, goToAnchor])

  const jumpHome = useCallback(() => {
    if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
    else window.open('/', '_blank', 'noopener,noreferrer')
  }, [location.pathname])

  return (
    <SwarmCursor
      count={390}
      size={5.6}
      spread={105}
      swirl={0.6}
      clickEffect="burst"
      color={isDark ? '#ffffff' : '#18181b'}
      accentColor={isDark ? '#d7e6ff' : '#4f46e5'}
      lightMode={!isDark}
      className="min-h-screen"
    >
      <>
        <Preloader onComplete={() => ScrollTrigger.refresh()} />
        <div className="scroll-progress fixed left-0 right-0 top-0 z-30 h-0.5 origin-left scale-x-0 bg-fg" aria-hidden="true" />
        {isHome ? (
          <div className="fixed left-4 top-20 z-20 hidden sm:block lg:left-8">
            <BranchedMenu
              items={menuItems}
              defaultOpen={[0, 1]}
              activeValue={activeSection}
              onSelect={jumpTo}
              color="var(--fg)"
              accentColor="var(--fg)"
              lineColor="var(--line)"
              width={180}
              rowHeight={34}
              indent={32}
              fontSize={13}
              className="py-2 pr-4"
            />
          </div>
        ) : null}

        <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
          <nav className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={jumpHome} aria-label="WingHarness 首页" className="cursor-pointer">
              <Logo />
            </button>
            <div className="flex items-center gap-4 text-sm text-muted">
              <div className="flex items-center gap-6">
                <button type="button" onClick={() => jumpTo('features', menuItems[0].children[1])} className="transition-colors hover:text-fg">
                  特性
                </button>
                <button type="button" onClick={() => jumpTo('docs', menuItems[1].children[0])} className="transition-colors hover:text-fg">
                  文档
                </button>
                <a className="transition-colors hover:text-fg" href={githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
              <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
            </div>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage isDark={isDark} />} />
          <Route path="/docs" element={<DocsHome />} />
          <Route path="/docs/demo1" element={<Demo1 />} />
          <Route path="/docs/demo2" element={<Demo2 />} />
          <Route path="/docs/demo3" element={<Demo3 />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <Logo />
            <p>© {new Date().getFullYear()} WingHarness. All rights reserved.</p>
          </div>
        </footer>
      </>
    </SwarmCursor>
  )
}
