# WingHarness 官网

WingHarness 官方网站。当前是 **Vite + React + Tailwind CSS** 的最小可运行起点，黑白灰极简风格，并接入了 [React Bits](https://reactbits.dev) 组件源（按需复制，不引入整套组件库）。

## 技术栈

| 用途 | 包 | 版本 |
| --- | --- | --- |
| 构建 | `vite` | 8.4 |
| UI | `react` / `react-dom` | 19.3 |
| React 插件 | `@vitejs/plugin-react` | 6.3 |
| 样式 | `tailwindcss` + `@tailwindcss/vite` | 4.3 |
| 类名工具 | `clsx` + `tailwind-merge` | 2.1 / 3.7 |
| 组件安装器 | shadcn CLI（通过 `pnpm dlx` 使用，非运行时依赖） | 4.x |
| 包管理器 | pnpm | 12 |

## 开发

```sh
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # 输出到 dist/
pnpm preview  # 预览生产构建
```

## 结构

```plaintext
index.html            入口 HTML（标题、描述、favicon）
vite.config.js        Vite 配置（含 @ -> src 别名）
jsconfig.json         @/* 路径别名提示
components.json       shadcn / React Bits registry 配置
public/favicon.svg    站点图标
src/main.jsx          React 挂载
src/App.jsx           首页（导航 / HoloMosaic Hero / 特性 / 下载 / 页脚）
src/index.css         Tailwind 引入 + 黑白灰设计令牌
src/lib/utils.js      cn() 类名合并工具
src/hooks/            系统主题检测
src/components/       React Bits 组件
```

## React Bits

React Bits 不是 npm 包，而是一个 shadcn registry：按需把**单个组件的源码**复制进项目。npm 上名为 `react-bits` 的包是另一个老项目，与此无关。

registry 已写入 `components.json`：

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

本项目同时使用了两种组件变体：

```sh
# Tailwind 版本示例
pnpm dlx shadcn@latest add @react-bits/SplitText-JS-TW

# 当前首屏使用的 CSS 版本
pnpm dlx shadcn@latest add @react-bits/HoloMosaic-JS-CSS
pnpm dlx shadcn@latest add @react-bits/TechText-JS-CSS
```

- `-JS-TW`：JavaScript + Tailwind
- `-JS-CSS`：JavaScript + 原生 CSS
- `-TS-TW` / `-TS-CSS`：TypeScript 版本

组件会被复制到 `src/components/`，之后完全由你掌控。当前首屏集成方式：

- **HoloMosaic**：Hero 区域的 WebGL2 全屏背景，随系统深浅色主题切换参数。
- **TechText**：Hero 区域的 `WingHarness` 互动名称，支持指针扫过、拖动和点击弹跳。
- **ShinyText**：已安装但暂未放入页面，作为 React Bits registry 连通性示例。

> shadcn CLI 只是安装器，不会出现在运行时依赖里。`components.json`、`jsconfig.json` 和 `cn()` 已配好；shadcn/ui 的成套组件和主题令牌暂未引入，需要时再接入。

## 约定

- 颜色统一走 `src/index.css` 的语义令牌：`bg-bg`、`text-fg`、`text-muted`、`border-line`、`bg-surface`。
- 主题跟随系统 `prefers-color-scheme`，无需 JS 切换；需要手动切换时再引入 `data-theme`。
- HoloMosaic 依赖 WebGL2；不支持 WebGL2 的浏览器会保留页面内容，但背景效果不会绘制。
- 其余依赖按需添加，保持包数量最小。
