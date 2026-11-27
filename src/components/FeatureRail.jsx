import { useState } from 'react'
import './FeatureRail.css'

const defaultFeatures = [
  {
    title: '窗口与路由',
    eyebrow: 'Foundation',
    description: '多窗口生命周期、无边框标题栏与前端路由已经接好，打开就能用。',
  },
  {
    title: '系统托盘',
    eyebrow: 'Native',
    description: '托盘菜单、开机自启与单实例运行都已封装，不再重复踩平台差异的坑。',
  },
  {
    title: '终端面板',
    eyebrow: 'Developer tools',
    description: '内置 PTY 终端，跨平台 shell 开箱可用，适合工具类桌面应用。',
  },
  {
    title: '文件预览',
    eyebrow: 'Workspace',
    description: '文本、图片与常见文档的预览能力已集成，专注你的核心业务。',
  },
]

/**
 * 官网能力卡片横向轨道。
 * - hover / focus-visible 时整卡反色高亮
 * - 点击后保留选中态（aria-pressed），可选的 onSelect 回调
 * - 依次入场，尊重 prefers-reduced-motion
 */
export default function FeatureRail({
  features = defaultFeatures,
  heading = '开箱即用的能力',
  intro = '桌面应用需要的基础设施一次接好，你只需要关心真正重要的部分。',
  onSelect,
  className = '',
}) {
  const [selected, setSelected] = useState(null)
  const headingId = 'feature-rail-heading'

  const select = (feature, index) => {
    setSelected(index)
    onSelect?.(feature, index)
  }

  return (
    <section
      className={`feature-rail${className ? ` ${className}` : ''}`}
      aria-labelledby={headingId}
    >
      <div className="feature-rail__header">
        <div>
          <p className="feature-rail__kicker">Capabilities / 04</p>
          <h2 id={headingId} className="feature-rail__heading">{heading}</h2>
        </div>
        <p className="feature-rail__intro">{intro}</p>
      </div>

      <ul className="feature-rail__list" aria-label="官网能力列表">
        {features.map((feature, index) => {
          const number = String(index + 1).padStart(2, '0')
          const titleId = `feature-rail-title-${index}`
          const descriptionId = `feature-rail-description-${index}`

          return (
            <li key={`${number}-${feature.title}`} className="feature-rail__item">
              <button
                className="feature-rail__button"
                type="button"
                aria-pressed={selected === index}
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                onClick={() => select(feature, index)}
              >
                <span className="feature-rail__topline" aria-hidden="true">
                  <span className="feature-rail__number">{number}</span>
                  <span className="feature-rail__arrow">↗</span>
                </span>
                <span className="feature-rail__eyebrow">{feature.eyebrow}</span>
                <span id={titleId} className="feature-rail__title">{feature.title}</span>
                <span id={descriptionId} className="feature-rail__description">{feature.description}</span>
                <span className="feature-rail__rule" aria-hidden="true" />
                <span className="feature-rail__prompt" aria-hidden="true">Explore capability</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
