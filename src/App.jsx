import { useEffect, useState } from 'react'
import { Download04Icon, InformationCircleIcon, Layers01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import BranchedMenu from '@/components/BranchedMenu'
import SwarmCursor from '@/components/SwarmCursor'
import HoloMosaic from '@/components/HoloMosaic'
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
      { value: 'download', label: '下载', icon: Download04Icon },
      { value: 'about', label: '关于项目', icon: InformationCircleIcon },
    ],
  },
]

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 64 64" className="size-8">
        <rect width="64" height="64" rx="14" className="fill-fg" />
        <path
          d="M14 20 L24 46 L32 28 L40 46 L50 20"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-bg"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-tight">WingHarness</span>
    </span>
  )
}

export default function App() {
  const { isDark, toggleTheme } = usePrefersDark()
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', 'features', 'download', 'about']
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
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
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
        <section id="home" className="relative isolate overflow-hidden border-b border-line">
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
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
              Tauri v2 · Desktop Foundation
            </p>
            <TechText
              text="WingHarness"
              fontSize={180}
              fontWeight={600}
              align="left"
              reveal="letter"
              intro="none"
              clickKick
              guides={false}
              className="mt-3 h-40 w-full sm:h-52 lg:h-64"
            />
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
          </div>
        </section>

        <section id="features" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">开箱即用的能力</h2>
              <span className="hidden font-mono text-xs text-muted sm:block">/ 04</span>
            </div>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {features.map((feature, index) => (
                <li key={feature.title} className="bg-surface p-7 sm:p-8">
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{feature.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{feature.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="download" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <div className="rounded-2xl border border-line bg-surface px-7 py-12 sm:px-14 sm:py-16">
              <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Download</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                在 Windows 上开始使用
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                下载安装包并运行，或者从源码构建属于你自己的版本。发布页会同步最新安装包与更新日志。
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-80"
                  href={`${githubUrl}/releases`}
                  target="_blank"
                  rel="noreferrer"
                >
                  前往下载
                </a>
                <a
                  className="inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg"
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub 仓库
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">About</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">为桌面应用而生的起点</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              WingHarness 是一个持续演进的 Tauri v2 基础模板。这里会逐步加入更多窗口能力、原生集成和开发工具，让每一次启动都更接近产品。
            </p>
          </div>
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
