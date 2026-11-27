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
src/App.jsx           首页（导航 / Hero / 特性 / 下载 / 页脚）
src/index.css         Tailwind 引入 + 黑白灰设计令牌
src/lib/utils.js      cn() 类名合并工具
src/components/       组件（含已安装的 ShinyText）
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

本项目使用 **JavaScript + Tailwind**，因此安装时选择 `-JS-TW` 后缀：

```sh
# 示例：添加 Split Text（会动安装该组件需要的依赖，如 gsap）
pnpm dlx shadcn@latest add @react-bits/SplitText-JS-TW
```

- `-JS-TW`：JavaScript + Tailwind（本项目使用）
- `-JS-CSS`：JavaScript + 原生 CSS
- `-TS-TW` / `-TS-CSS`：TypeScript 版本

组件会被复制到 `src/components/`，之后完全由你掌控。已安装一个无额外依赖的示例：`src/components/ShinyText.jsx`。

> shadcn CLI 只是安装器，不会出现在运行时依赖里。`components.json`、`jsconfig.json` 和 `cn()` 已配好；shadcn/ui 的成套组件和主题令牌暂未引入，需要时再接入。

## 约定

- 颜色统一走 `src/index.css` 的语义令牌：`bg-bg`、`text-fg`、`text-muted`、`border-line`、`bg-surface`。
- 主题跟随系统 `prefers-color-scheme`，无需 JS 切换；需要手动切换时再引入 `data-theme`。
- 其余依赖按需添加，保持包数量最小。
