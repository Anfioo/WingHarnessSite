import { useRef, useState } from 'react'
import LaserFlow from '@/components/LaserFlow'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import './demo3.css'

const defaults = {
  beamPosition: 0.5,
  color: '#3847ff',
  intensity: 1.8,
  flare: 1.5,
  spread: 1.5,
  fog: 0.2,
  dust: 1.6,
}

const sliders = [
  { key: 'beamPosition', label: '光束位置 beamPosition', min: 0, max: 1, step: 0.01 },
  { key: 'intensity', label: '亮度 intensity', min: 0, max: 3, step: 0.1 },
  { key: 'flare', label: '溅射 flare', min: 0.2, max: 4, step: 0.1 },
  { key: 'spread', label: '扩散 spread', min: 0.1, max: 4, step: 0.1 },
  { key: 'fog', label: '烟雾 fog', min: 0, max: 1, step: 0.05 },
  { key: 'dust', label: '尘埃 dust', min: 0, max: 3, step: 0.1 },
]

const colors = ['#3847ff', '#22d3ee', '#a855f7', '#f43f5e', '#22c55e']

const propList = [
  { name: 'surfaceRef', type: 'RefObject', desc: '光束落点元素，光会沿它的顶边扩散并从圆角溢出。' },
  { name: 'beamPosition', type: 'number', desc: '光束的水平位置，0 为最左、1 为最右。' },
  { name: 'color', type: 'string', desc: '光束颜色，其余色调都会由它推导。' },
  { name: 'intensity', type: 'number', desc: '整体亮度。' },
  { name: 'flare', type: 'number', desc: '光束与表面相交处的溅射大小。' },
  { name: 'spread', type: 'number', desc: '光沿表面扩散的距离。' },
  { name: 'fog', type: 'number', desc: '被光束照亮的烟雾量，0 关闭。' },
  { name: 'dust', type: 'number', desc: '随光流动的闪光尘埃量。' },
  { name: 'revealImage', type: 'string', desc: '在光标附近透过光显现的图片。' },
  { name: 'theme', type: "'dark' | 'light'", desc: '根据页面底色选择，浅色背景用 light。' },
]

export default function Demo3() {
  useDocumentTitle('WingHarness-Demo 3')

  const surfaceRef = useRef(null)
  const [settings, setSettings] = useState(defaults)

  const update = (key, value) => setSettings((current) => ({ ...current, [key]: value }))

  return (
    <main className="demo-laser">
      <section className="demo-laser__hero">
        <p className="demo-laser__kicker">Demo 03 / LaserFlow</p>
        <h1 className="demo-laser__title">光束特效</h1>
        <p className="demo-laser__intro">
          来自 React Bits 的 LaserFlow：一束 WebGL2 光线落在卡片顶边，沿圆角扩散并带出烟雾与尘埃。移动鼠标还能看到透镜与图片显影。
        </p>
      </section>

      <section className="demo-laser__stage" aria-label="LaserFlow 光束演示">
        <LaserFlow
          className="demo-laser__flow"
          surfaceRef={surfaceRef}
          theme="dark"
          revealImage="/laser-reveal.svg"
          revealRadius={220}
          revealOpacity={0.55}
          beamPosition={settings.beamPosition}
          color={settings.color}
          intensity={settings.intensity}
          flare={settings.flare}
          spread={settings.spread}
          fog={settings.fog}
          dust={settings.dust}
        />
        <div ref={surfaceRef} className="demo-laser__surface">
          <span className="demo-laser__surface-kicker">WingHarness</span>
          <p className="demo-laser__surface-title">桌面应用基座</p>
          <p className="demo-laser__surface-text">光束落在这张卡片上 · 移动鼠标试试</p>
        </div>
        <span className="demo-laser__hint">Live WebGL2 · 可调参数</span>
      </section>

      <section className="demo-laser__panel">
        <div className="demo-laser__panel-head">
          <div>
            <p className="demo-laser__kicker">01 / Playground</p>
            <h2>实时调参</h2>
          </div>
          <button type="button" className="demo-laser__reset" onClick={() => setSettings(defaults)}>
            重置
          </button>
        </div>

        <div className="demo-laser__sliders">
          {sliders.map((slider) => (
            <label key={slider.key} className="demo-laser__slider">
              <span className="demo-laser__slider-label">
                <span>{slider.label}</span>
                <span className="demo-laser__slider-value">{Number(settings[slider.key]).toFixed(2)}</span>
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

        <div className="demo-laser__colors">
          <span className="demo-laser__colors-label">光束颜色</span>
          <div className="demo-laser__swatches">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`使用颜色 ${color}`}
                className={`demo-laser__swatch${settings.color === color ? ' demo-laser__swatch--active' : ''}`}
                style={{ '--swatch': color }}
                onClick={() => update('color', color)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="demo-laser__section">
        <p className="demo-laser__kicker">02 / Props</p>
        <h2>常用参数</h2>
        <div className="demo-laser__props">
          {propList.map((prop) => (
            <article key={prop.name} className="demo-laser__prop">
              <div className="demo-laser__prop-head">
                <code>{prop.name}</code>
                <span>{prop.type}</span>
              </div>
              <p>{prop.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="demo-laser__section">
        <p className="demo-laser__kicker">03 / Usage</p>
        <h2>接入方式</h2>
        <p className="demo-laser__copy">
          把组件放进一个固定高度的相对定位容器，再把 surfaceRef 指向光束要落下的元素即可。
        </p>
        <pre className="demo-laser__code">
          <code>{`import { useRef } from 'react'
import LaserFlow from '@/components/LaserFlow'

export default function Hero() {
  const cardRef = useRef(null)

  return (
    <div className="hero">
      <LaserFlow surfaceRef={cardRef} beamPosition={0.5} color="#3847ff" />
      <div ref={cardRef} className="hero__card">
        ...
      </div>
    </div>
  )
}`}</code>
        </pre>
      </section>
    </main>
  )
}
