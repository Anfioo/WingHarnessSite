import { useEffect, useLayoutEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download04Icon, InformationCircleIcon, Layers01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import BranchedMenu from '@/components/BranchedMenu'
import FeatureRail from '@/components/FeatureRail'
import SignalGrid from '@/components/SignalGrid'
import MaskReveal from '@/components/MaskReveal'
import Marquee from '@/components/Marquee'
import MegaPanels from '@/components/MegaPanels'
import HorizontalDeck from '@/components/HorizontalDeck'
import SwarmCursor from '@/components/SwarmCursor'
import HoloMosaic from '@/components/HoloMosaic'
import MetallicPaint from '@/components/MetallicPaint'
import TechText from '@/components/TechText'
import { usePrefersDark } from '@/hooks/usePrefersDark'

const features = [
  {
    title: '窗口与路由',
    description: '多窗口生命周期、无边框标题栏与前端路由已经接好，打开就能用。',
  },
  {
    title: '系统托盘',
    description: '托盘菜单、开机自启与单实例运行都已封装，不再重复踩平台差异的坑。',
  },
  {
    title: '终端面板',
    description: '内置 PTY 终端，跨平台 shell 开箱可用，适合工具类桌面应用。',
  },
  {
    title: '文件预览',
    description: '文本、图片与常见文档的预览能力已集成，专注你的核心业务。',
  },
]

const githubUrl = 'https://github.com/Anfioo/WingHarness'

const menuItems = [
  {
    label: 'WingHarness',
    children: [
      { value: 'home', label: '首页', icon: Home01Icon },
      { value: 'features', label: '核心能力', icon: Layers01Icon },
      { value: 'architecture', label: '系统架构', icon: Layers01Icon },
      { value: 'workflow', label: '开发流程', icon: Layers01Icon },
      { value: 'download', label: '下载', icon: Download04Icon },
      { value: 'about', label: '关于项目', icon: InformationCircleIcon },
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

export default function App() {
  const { isDark, toggleTheme } = usePrefersDark()
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', 'features', 'architecture', 'workflow', 'download', 'about']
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
  }, [])

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('.motion-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#features', start: 'top 78%', once: true },
      })
      gsap.from('.motion-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#download', start: 'top 82%', once: true },
      })
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.35 },
      })
    })
    return () => context.revert()
  }, [])

  const jumpTo = (value) => {
    document.getElementById(value)?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(value)
  }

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
      <div className="scroll-progress fixed left-0 right-0 top-0 z-30 h-0.5 origin-left scale-x-0 bg-fg" aria-hidden="true" />
      <div className="fixed left-4 top-20 z-20 hidden sm:block lg:left-8">
        <BranchedMenu
          items={menuItems}
          defaultOpen={[0]}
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

      <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" aria-label="WingHarness 首页">
            <Logo />
          </a>
          <div className="flex items-center gap-4 text-sm text-muted">
            <div className="flex items-center gap-6">
              <a className="transition-colors hover:text-fg" href="#features">
                特性
              </a>
              <a className="transition-colors hover:text-fg" href="#download">
                下载
              </a>
              <a
                className="transition-colors hover:text-fg"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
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
          </div>
        </nav>
      </header>

      <main id="top">
        <MaskReveal as="section" variant="inset" className="hero-section relative isolate overflow-hidden border-b border-line" id="home">
          <SignalGrid dotCount={28} gridSize={48} opacity={0.28} seed={7} />
          <div className="absolute inset-0 -z-20">
            <HoloMosaic
              color={isDark ? '#000000' : '#f5f5f7'}
              metalColor={isDark ? '#e8ebf1' : '#6e6e73'}
              spectrum="full"
              lightMode={!isDark}
              tileSize={1}
              gap={0.08}
              scatter={0.3}
              tilt={0.35}
              saturation={isDark ? 0.22 : 0.16}
              intensity={isDark ? 1.2 : 1.05}
              ripple={0.6}
              glitter={0.8}
              sheen={0.8}
              grain={0.06}
              speed={0.5}
              fade={0.18}
              intro
              mouseInteraction
              flipOnClick
            />
          </div>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-bg/20 via-bg/10 to-bg" />

          <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-6 py-20 sm:py-24">
            <div className="mb-8 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
              <span className="status-dot" aria-hidden="true" />
              <span>Open source desktop foundation</span>
              <span className="hidden text-line sm:inline">/</span>
              <span className="hidden sm:inline">Tauri v2 ready</span>
            </div>
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
              Tauri v2 · Desktop Foundation
            </p>
            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 lg:gap-6">
              <div
                className="relative h-[157px] w-[188px] shrink-0 sm:h-[179px] sm:w-[214px] md:h-56 md:w-[269px] lg:h-[314px] lg:w-[375px]"
                aria-hidden="true"
              >
                <MetallicPaint
                  imageSrc="/logo-mark.svg"
                  color={isDark ? '#ffffff' : '#a6a6ad'}
                  density={2.4}
                  softness={0.12}
                  dispersion={0.32}
                  distortion={0.06}
                  edgeBend={0.85}
                  angle={70}
                  speed={1}
                  scale={1}
                  rotation={0}
                  mouseTilt={0.6}
                  lightMode={!isDark}
                  bufferWidthScale={0.75}
                  intro
                />
              </div>
              <TechText
                text="WingHarness"
                fontSize={180}
                fontWeight={600}
                align="left"
                reveal="letter"
                intro="none"
                clickKick
                guides={false}
                className="h-36 w-full min-w-0 sm:h-44 sm:w-auto sm:flex-1 lg:h-64"
              />
            </div>
            <h1 className="mt-8 max-w-2xl text-2xl font-semibold leading-[1.25] tracking-tight text-balance sm:text-3xl lg:text-4xl">
              把基础设施都接好，第一行代码就写业务。
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              WingHarness 是一个基于 Tauri v2 的桌面应用基座。窗口、路由、托盘、终端与文件预览都已就位，
              你只需要关心真正重要的部分。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-80"
                href="#download"
              >
                下载 Windows 版
              </a>
              <a
                className="inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                查看源码
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-muted">当前版本 · Windows 10 / 11 · x64</p>
            <div className="mt-12 grid max-w-xl grid-cols-3 border-y border-line py-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Runtime</p>
                <p className="mt-1 text-sm font-medium">Tauri v2</p>
              </div>
              <div className="border-l border-line pl-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Platform</p>
                <p className="mt-1 text-sm font-medium">Windows</p>
              </div>
              <div className="border-l border-line pl-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">License</p>
                <p className="mt-1 text-sm font-medium">Open source</p>
              </div>
            </div>
          </div>
        </MaskReveal>

        <Marquee items={['Tauri v2', 'React 19', 'Rust core', 'Native desktop', 'Windows ready']} />

        <section id="features" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <MaskReveal variant="up">
              <FeatureRail features={features} className="motion-reveal" />
            </MaskReveal>
          </div>
        </section>

        <MegaPanels id="architecture" />

        <HorizontalDeck id="workflow" />

        <section id="download" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
            <MaskReveal variant="wipe">
              <div className="motion-card relative overflow-hidden rounded-2xl border border-line bg-surface px-7 py-12 sm:px-14 sm:py-16">
              <SignalGrid dotCount={12} gridSize={36} opacity={0.16} seed={19} />
              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Download</p>
                  <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">在 Windows 上开始使用</h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    下载安装包并运行，或者从源码构建属于你自己的版本。发布页会同步最新安装包与更新日志。
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  <a className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-80" href={`${githubUrl}/releases`} target="_blank" rel="noreferrer">
                    前往下载
                  </a>
                  <a className="inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg" href={githubUrl} target="_blank" rel="noreferrer">
                    GitHub 仓库
                  </a>
                </div>
              </div>
              </div>
            </MaskReveal>
          </div>
        </section>
        <section id="about" className="border-t border-line">
          <MaskReveal variant="up">
            <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">About / WingHarness</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">为桌面应用而生的起点</h2>
            </div>
            <div>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                WingHarness 是一个持续演进的 Tauri v2 基础模板。它把窗口、路由、托盘、终端与文件预览这些基础能力整理成清晰的起点，让团队可以更快进入真正的产品设计。
              </p>
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 sm:grid-cols-3">
                <div><p className="font-mono text-[10px] text-muted uppercase">Built for</p><p className="mt-2 text-sm font-medium">Product teams</p></div>
                <div><p className="font-mono text-[10px] text-muted uppercase">Powered by</p><p className="mt-2 text-sm font-medium">Rust + React</p></div>
                <div><p className="font-mono text-[10px] text-muted uppercase">Focus</p><p className="mt-2 text-sm font-medium">Ship faster</p></div>
              </div>
            </div>
            </div>
          </MaskReveal>
        </section>
      </main>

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
