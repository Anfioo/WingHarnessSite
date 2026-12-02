import { useState } from 'react'
import GooeyNav from '@/components/GooeyNav'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import './demo2.css'

const items = [{ label: '概览' }, { label: '组件' }, { label: '主题' }, { label: '发布' }]

const sections = [
  {
    title: '液态胶囊导航',
    text: '菜单项被一层毛玻璃胶囊包住，选中时会碎成液滴飞向新的位置，再融回同一个整体。',
  },
  {
    title: '距离场融合',
    text: '着色器用有符号距离场把胶囊与液滴合并，没有借助 CSS 滤镜做近似，所以边缘始终是干净的。',
  },
  {
    title: '自动对比配色',
    text: 'dark / light 两套底色开箱即用，也可以传入 color 自定义胶囊颜色，文字颜色会自动挑选高对比色。',
  },
  {
    title: '可直接复制接入',
    text: '没有外部依赖，把组件与样式放进项目即可；不支持 WebGL2 时自动退回普通胶囊背景。',
  },
]

const defaults = {
  activeIndex: 0,
  theme: 'dark',
  size: 'md',
  frame: true,
  hoverEffect: true,
  animationTime: 600,
  particleCount: 15,
  spread: 56,
  timeVariance: 300,
  gooeyness: 0.5,
  wobble: 0.5,
  color: '',
}

const sizes = ['sm', 'md', 'lg']
const themes = ['dark', 'light']
const palette = ['#f4f4f5', '#6366f1', '#22d3ee', '#f43f5e', '#22c55e', '#f59e0b']

const sliders = [
  { key: 'animationTime', label: '动画时长 animationTime', min: 200, max: 1200, step: 50, unit: 'ms' },
  { key: 'particleCount', label: '液滴数量 particleCount', min: 1, max: 30, step: 1 },
  { key: 'spread', label: '飞散距离 spread', min: 0, max: 120, step: 2, unit: 'px' },
  { key: 'timeVariance', label: '时间抖动 timeVariance', min: 0, max: 600, step: 20, unit: 'ms' },
  { key: 'gooeyness', label: '黏合度 gooeyness', min: 0, max: 1, step: 0.05 },
  { key: 'wobble', label: '回弹 wobble', min: 0, max: 1, step: 0.05 },
]

const propList = [
  { name: 'items', type: '{ label, href?, icon? }[]', desc: '导航项。没有 href 的项会渲染成按钮。' },
  { name: 'activeIndex', type: 'number', desc: '受控选中项，配合 onChange 使用。' },
  { name: 'onChange', type: '(index, item) => void', desc: '选中变化时回调，参数是索引与导航项。' },
  { name: 'theme', type: "'dark' | 'light'", desc: '外框与文字的配色方案。' },
  { name: 'color', type: 'string', desc: '胶囊颜色；不传则按主题取高对比色。' },
  { name: 'activeTextColor', type: 'string', desc: '胶囊内文字颜色，默认由胶囊颜色推导。' },
  { name: 'colors', type: 'string[]', desc: '液滴颜色，多个颜色会在融合时互相过渡。' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", desc: '导航项的字号与内边距。' },
  { name: 'frame', type: 'boolean', desc: '是否显示外层的毛玻璃面板。' },
  { name: 'animationTime', type: 'number', desc: '液滴飞到新位置的时长，单位毫秒。' },
  { name: 'particleCount', type: 'number', desc: '选中时胶囊分裂出的液滴数量。' },
  { name: 'spread', type: 'number', desc: '液滴在途中散开的距离，单位像素。' },
  { name: 'timeVariance', type: 'number', desc: '每个液滴出发时间的随机浮动。' },
  { name: 'gooeyness', type: 'number', desc: '液滴与胶囊互相融合的强度，0 到 1。' },
  { name: 'wobble', type: 'number', desc: '新胶囊成形时的回弹幅度，0 到 1。' },
  { name: 'hoverEffect', type: 'boolean', desc: '悬停项背后的柔和高光。' },
]

export default function Demo2() {
  useDocumentTitle('WingHarness-Demo 2')

  const [settings, setSettings] = useState(defaults)
  const update = (key, value) => setSettings((current) => ({ ...current, [key]: value }))
  const section = sections[settings.activeIndex] ?? sections[0]

  return (
    <main className="demo-gooey">
      <section className="demo-gooey__hero">
        <p className="demo-gooey__kicker">Demo 02 / GooeyNav</p>
        <h1 className="demo-gooey__title">液态导航</h1>
        <p className="demo-gooey__intro">
          来自 React Bits 的 GooeyNav：选中的胶囊会碎成液滴，穿过一段贝塞尔路径后在新位置重新融合。下面这一条是可交互的真实组件，右侧参数会即时生效。
        </p>
      </section>

      <section className="demo-gooey__stage" data-nav-theme={settings.theme} aria-label="GooeyNav 液态导航演示">
        <span className="demo-gooey__hint">Live WebGL2 · 点击切换</span>
        <div className="demo-gooey__stage-inner">
          <GooeyNav
            items={items}
            activeIndex={settings.activeIndex}
            onChange={(index) => update('activeIndex', index)}
            theme={settings.theme}
            color={settings.color || undefined}
            size={settings.size}
            frame={settings.frame}
            hoverEffect={settings.hoverEffect}
            animationTime={settings.animationTime}
            particleCount={settings.particleCount}
            spread={settings.spread}
            timeVariance={settings.timeVariance}
            gooeyness={settings.gooeyness}
            wobble={settings.wobble}
          />

          <div className="demo-gooey__readout" key={settings.activeIndex}>
            <p className="demo-gooey__readout-label">
              {String(settings.activeIndex + 1).padStart(2, '0')} / {section.title}
            </p>
            <p className="demo-gooey__readout-text">{section.text}</p>
          </div>
        </div>
      </section>

      <section className="demo-gooey__panel">
        <div className="demo-gooey__panel-head">
          <div>
            <p className="demo-gooey__kicker">01 / Playground</p>
            <h2>实时调参</h2>
          </div>
          <button type="button" className="demo-gooey__reset" onClick={() => setSettings(defaults)}>
            重置
          </button>
        </div>

        <div className="demo-gooey__controls">
          <div className="demo-gooey__control">
            <span className="demo-gooey__control-label">主题 theme</span>
            <div className="demo-gooey__seg">
              {themes.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  aria-pressed={settings.theme === theme}
                  className={`demo-gooey__seg-btn${settings.theme === theme ? ' demo-gooey__seg-btn--on' : ''}`}
                  onClick={() => update('theme', theme)}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-gooey__control">
            <span className="demo-gooey__control-label">尺寸 size</span>
            <div className="demo-gooey__seg">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={settings.size === size}
                  className={`demo-gooey__seg-btn${settings.size === size ? ' demo-gooey__seg-btn--on' : ''}`}
                  onClick={() => update('size', size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-gooey__control demo-gooey__control--toggles">
            <button
              type="button"
              aria-pressed={settings.frame}
              className={`demo-gooey__toggle${settings.frame ? ' demo-gooey__toggle--on' : ''}`}
              onClick={() => update('frame', !settings.frame)}
            >
              毛玻璃外框
            </button>
            <button
              type="button"
              aria-pressed={settings.hoverEffect}
              className={`demo-gooey__toggle${settings.hoverEffect ? ' demo-gooey__toggle--on' : ''}`}
              onClick={() => update('hoverEffect', !settings.hoverEffect)}
            >
              悬停高光
            </button>
          </div>
        </div>

        <div className="demo-gooey__sliders">
          {sliders.map((slider) => (
            <label key={slider.key} className="demo-gooey__slider">
              <span className="demo-gooey__slider-label">
                <span>{slider.label}</span>
                <span className="demo-gooey__slider-value">
                  {settings[slider.key]}
                  {slider.unit ? ` ${slider.unit}` : ''}
                </span>
              </span>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={settings[slider.key]}
                onChange={(event) => update(slider.key, Number(event.target.value))}
              />
            </label>
          ))}
        </div>

        <div className="demo-gooey__colors">
          <span className="demo-gooey__control-label">胶囊颜色 color</span>
          <div className="demo-gooey__swatches">
            <button
              type="button"
              aria-label="跟随主题"
              className={`demo-gooey__swatch demo-gooey__swatch--auto${
                settings.color ? '' : ' demo-gooey__swatch--active'
              }`}
              onClick={() => update('color', '')}
            />
            {palette.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`使用颜色 ${color}`}
                className={`demo-gooey__swatch${settings.color === color ? ' demo-gooey__swatch--active' : ''}`}
                style={{ '--swatch': color }}
                onClick={() => update('color', color)}
              />
            ))}
          </div>
          <code className="demo-gooey__color-value">{settings.color || 'auto'}</code>
        </div>
      </section>

      <section className="demo-gooey__section">
        <p className="demo-gooey__kicker">02 / Props</p>
        <h2>常用参数</h2>
        <div className="demo-gooey__props">
          {propList.map((prop) => (
            <article key={prop.name} className="demo-gooey__prop">
              <div className="demo-gooey__prop-head">
                <code>{prop.name}</code>
                <span>{prop.type}</span>
              </div>
              <p>{prop.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="demo-gooey__section">
        <p className="demo-gooey__kicker">03 / Usage</p>
        <h2>接入方式</h2>
        <p className="demo-gooey__copy">
          导航项没有 href 时会被渲染成按钮，因此可以直接用一个受控的 activeIndex 驱动页面内的切换。
        </p>
        <pre className="demo-gooey__code">
          <code>{`import GooeyNav from '@/components/GooeyNav'

const items = [{ label: '概览' }, { label: '组件' }, { label: '主题' }]

export default function Menu() {
  const [active, setActive] = useState(0)

  return (
    <GooeyNav
      items={items}
      activeIndex={active}
      onChange={(index) => setActive(index)}
      theme="dark"
      size="md"
      gooeyness={0.5}
      wobble={0.5}
    />
  )
}`}</code>
        </pre>
      </section>
    </main>
  )
}
