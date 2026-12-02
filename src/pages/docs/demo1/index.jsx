import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import './demo1.css'

const highlights = [
  {
    title: 'PTY 会话',
    description: '在 Windows、macOS 与 Linux 上启动对应的系统 shell，并同步窗口尺寸与字体设置。',
  },
  {
    title: '快捷键',
    description: '沿用常见终端的按键习惯，复制、粘贴、清屏与中断命令都可以直接使用。',
  },
  {
    title: '环境变量',
    description: '继承当前进程环境，也可以在创建会话时合并自定义 PATH 与临时变量。',
  },
  {
    title: '独立会话',
    description: '长时间运行的命令放在独立会话中，不会阻塞主窗口的事件循环。',
  },
]

export default function Demo1() {
  useDocumentTitle('WingHarness-Demo 1')

  return (
    <main className="demo-terminal">
      <section className="demo-terminal__hero">
        <p className="demo-terminal__kicker">Demo 01 / Terminal</p>
        <h1 className="demo-terminal__title">终端面板</h1>
        <p className="demo-terminal__intro">
          一个可直接嵌入的 PTY 终端示例，覆盖会话创建、输入输出、快捷键与常见配置。
        </p>
        <div className="demo-terminal__actions">
          <a className="demo-terminal__button demo-terminal__button--primary" href="#demo1-embed">
            查看接入方式
          </a>
          <a className="demo-terminal__button" href="#demo1-shortcuts">
            快捷键
          </a>
        </div>
      </section>

      <section className="demo-terminal__window" aria-label="终端预览">
        <div className="demo-terminal__bar">
          <span className="demo-terminal__dot demo-terminal__dot--red" />
          <span className="demo-terminal__dot demo-terminal__dot--yellow" />
          <span className="demo-terminal__dot demo-terminal__dot--green" />
          <span className="demo-terminal__bar-title">wingharness — powershell</span>
        </div>
        <pre className="demo-terminal__screen">
          <code>
            <span className="demo-terminal__prompt">PS C:\project&gt;</span> pnpm tauri dev{'\n'}
            <span className="demo-terminal__muted">info</span> starting dev server on http://localhost:15179{'\n'}
            <span className="demo-terminal__muted">info</span> compiling src-tauri (debug){'\n'}
            <span className="demo-terminal__ok">ready</span> window created in 1.2s{'\n'}
            <span className="demo-terminal__prompt">PS C:\project&gt;</span> <span className="demo-terminal__cursor" />
          </code>
        </pre>
      </section>

      <section id="demo1-shortcuts" className="demo-terminal__section scroll-mt-28">
        <p className="demo-terminal__kicker">01 / Shortcuts</p>
        <h2>常用快捷键</h2>
        <div className="demo-terminal__keys">
          {[
            ['Ctrl + `', '显示 / 隐藏终端'],
            ['Ctrl + C', '中断当前命令'],
            ['Ctrl + L', '清空屏幕'],
            ['Cmd + K', '清空屏幕（macOS）'],
          ].map(([key, action]) => (
            <div key={key} className="demo-terminal__key-row">
              <kbd>{key}</kbd>
              <span>{action}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="demo1-embed" className="demo-terminal__section scroll-mt-28">
        <p className="demo-terminal__kicker">02 / Embed</p>
        <h2>嵌入到页面</h2>
        <p className="demo-terminal__copy">
          通过一个受控组件挂载终端，父级只需要传入工作目录与初始命令。
        </p>
        <pre className="demo-terminal__code">
          <code>{`import { Terminal } from '@wingharness/terminal'

<Terminal cwd="/project" shell="powershell" />`}</code>
        </pre>
      </section>

      <section className="demo-terminal__grid">
        {highlights.map((item) => (
          <article key={item.title} className="demo-terminal__card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
