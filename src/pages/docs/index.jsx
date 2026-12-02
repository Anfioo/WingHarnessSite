import SignalGrid from '@/components/SignalGrid'
import MaskReveal from '@/components/MaskReveal'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const githubUrl = 'https://github.com/Anfioo/WingHarness'

const sections = [
  {
    id: 'getting-started',
    label: '01 / Getting started',
    title: '快速开始',
    paragraphs: [
      '克隆仓库后安装依赖即可启动开发服务器。项目使用 Tauri v2 作为桌面运行时，React 负责界面层。',
      '开发模式下通过 pnpm tauri dev 同时启动前端与原生窗口；打包时使用 pnpm tauri build 生成安装包。',
    ],
    code: 'pnpm install\npnpm tauri dev',
  },
  {
    id: 'structure',
    label: '02 / Project structure',
    title: '目录结构',
    paragraphs: [
      'src 目录包含所有前端代码，src-tauri 目录是 Rust 侧的入口与配置。窗口、菜单、托盘等原生能力在 Rust 侧注册。',
      '前端通过 Tauri 提供的 IPC 通道调用原生能力，类型定义集中在 lib 目录中。',
    ],
    code: 'src/          前端界面与组件\nsrc-tauri/    Rust 原生入口与配置',
  },
  {
    id: 'window',
    label: '03 / Window & routing',
    title: '窗口与路由',
    paragraphs: [
      '窗口生命周期由原生侧统一管理，前端可以通过事件订阅窗口状态变化。无边框窗口的标题栏拖拽区域已在样式中预留。',
      '多窗口之间彼此独立，前端路由只作用于当前窗口内的视图切换。',
    ],
  },
  {
    id: 'next',
    label: '04 / Next steps',
    title: '继续深入',
    paragraphs: [
      '这份文档会持续补充架构说明、API 参考与常见问题的答案。',
      '如果遇到问题，欢迎在 GitHub 仓库提交 Issue 或参与讨论。',
    ],
  },
]

export default function DocsHome() {
  useDocumentTitle('WingHarness-文档')

  return (
    <main className="relative">
      <MaskReveal as="section" variant="inset" className="relative isolate overflow-hidden border-b border-line">
        <SignalGrid dotCount={22} gridSize={48} opacity={0.2} seed={31} />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-bg/10 to-bg" />
        <div className="relative max-w-6xl px-6 py-24 sm:py-32 lg:ml-12">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Docs / WingHarness</p>
          <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">文档</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            从安装到架构，逐步了解 WingHarness 提供的能力与约定。这里的内容会随版本持续更新。
          </p>
          <a
            className="mt-8 inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            查看源码
          </a>
        </div>
      </MaskReveal>

      <div className="max-w-6xl px-6 py-20 sm:py-24 lg:ml-12">
        <div className="grid gap-14 lg:grid-cols-[180px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 flex flex-col gap-3">
              <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">On this page</p>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-muted transition-colors hover:text-fg"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="flex flex-col gap-14">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-line pt-10 first:border-0 first:pt-0">
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{section.label}</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{section.title}</h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.code ? (
                  <pre className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface p-5 font-mono text-xs leading-relaxed text-fg">
                    <code>{section.code}</code>
                  </pre>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
