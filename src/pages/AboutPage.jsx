import SignalGrid from '@/components/SignalGrid'
import MaskReveal from '@/components/MaskReveal'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const githubUrl = 'https://github.com/Anfioo/WingHarness'

const facts = [
  { label: 'Built for', value: 'Product teams' },
  { label: 'Powered by', value: 'Rust + React' },
  { label: 'Focus', value: 'Ship faster' },
]

export default function AboutPage() {
  useDocumentTitle('WingHarness-关于项目')

  return (
    <main className="relative">
      <MaskReveal as="section" variant="inset" className="relative isolate overflow-hidden border-b border-line">
        <SignalGrid dotCount={20} gridSize={48} opacity={0.18} seed={11} />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-bg/10 to-bg" />
        <div className="relative mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">About / WingHarness</p>
          <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">为桌面应用而生的起点</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            WingHarness 是一个持续演进的 Tauri v2 基础模板。它把窗口、路由、托盘、终端与文件预览这些基础能力整理成清晰的起点，让团队可以更快进入真正的产品设计。
          </p>
        </div>
      </MaskReveal>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Why WingHarness</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">少做重复的事</h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              每个桌面项目都要从零处理窗口生命周期、托盘菜单、系统通知与 IPC 通信。这些工作本身不产生业务价值，却占据了项目启动阶段的大量时间。
            </p>
            <p>
              WingHarness 把这些共性能力预先接好并保持克制，让你可以直接从一个能运行的基座开始，专注在真正重要的产品功能上。
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{fact.label}</p>
                <p className="mt-2 text-sm font-medium">{fact.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-80"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              访问 GitHub
            </a>
            <a
              className="inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-fg"
              href={`${githubUrl}/releases`}
              target="_blank"
              rel="noreferrer"
            >
              查看发布版本
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
