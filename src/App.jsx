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
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" aria-label="WingHarness 首页">
            <Logo />
          </a>
          <div className="flex items-center gap-6 text-sm text-muted">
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
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Tauri v2 · Desktop Foundation
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
            把基础设施都接好，
            <br />
            第一行代码就写业务。
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            WingHarness 是一个基于 Tauri v2 的桌面应用基座。窗口、路由、托盘、终端与文件预览都已就位，
            你只需要关心真正重要的部分。
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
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
          <p className="mt-5 font-mono text-xs text-muted">当前版本 · Windows 10 / 11 · x64</p>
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
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p>© {new Date().getFullYear()} WingHarness. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
