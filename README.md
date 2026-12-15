# 小圆网格战棋（PWA）

可安装到手机桌面、支持离线的网页游戏。无需构建工具，纯静态文件。

## 目录结构

```
index.html                页面骨架 + 脚本加载顺序
manifest.webmanifest      PWA 清单（名称、图标、全屏显示）
sw.js                     Service Worker（离线缓存 + 自动更新）
css/style.css             样式
icons/                    应用图标（192 / 512 / maskable / iOS）
js/
  config.js               常量、配色、物品/配方/资源定义   ← 调数值改这里
  state.js                DOM 句柄、全局状态 S、动画变量
  core.js                 坐标/占格/实体查询、背包、提示
  audio.js                32-bit 音乐与音效
  entities.js             实体创建、资源刷新、史莱姆之王降临
  turn.js                 回合流程、胜负判定、野怪行动
  combat.js               移动范围、攻击/技能、伤害结算
  ai.js                   电脑 AI
  ui.js                   建造/工作台/仓库/商店/装备/属性面板、点击棋盘
  draw.js                 各角色/建筑/怪物的绘制函数
  render.js               渲染主循环
  main.js                 事件绑定与启动
  pwa.js                  注册 Service Worker
```

> 这些是普通 `<script>` 文件，共享同一个全局作用域，**加载顺序即 index.html 里的顺序**，不要随意调换。

## 本地运行

```bash
cd xiaoyuan-chess
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

Service Worker 只在 **https 或 localhost** 下工作，直接双击打开 index.html 或用局域网 http 地址不会启用离线/安装。

## 部署（必须是 https）

把整个文件夹放到任意静态托管即可：GitHub Pages、Cloudflare Pages、Netlify、自己的服务器等。
部署在子路径（如 `https://xxx.github.io/xiaoyuan-chess/`）也可以，所有路径都是相对路径。

## 安装到桌面

- **Android（Chrome）**：打开网址 → 右上角菜单 → 「安装应用 / 添加到主屏幕」
- **iPhone（Safari）**：打开网址 → 分享按钮 → 「添加到主屏幕」（必须用 Safari）

## 日常维护

| 你做了什么 | 需要做什么 |
| --- | --- |
| 修改 js / css 内容 | 直接部署。用户联网打开即是最新版（网络优先策略） |
| 新增 / 删除 / 改名文件 | ① index.html 里加/删 `<script>`（注意顺序） ② sw.js 的 `ASSETS` 列表同步 |
| 想强制清空所有人的旧缓存 | sw.js 里 `CACHE_VERSION` 加 1 |
| 改图标 | 替换 icons/ 下的 PNG（尺寸保持不变），并把 `CACHE_VERSION` 加 1 |

离线时自动使用缓存；联网但网络很慢时，4 秒后同样回退到缓存。

## 以后可以做的

当前是「按文件拆分」，各文件之间仍共享全局变量（和原单文件行为完全一致，零风险）。
如果以后想进一步解耦，可以把它们逐步改成 ES Module（`import/export`），并把全局状态集中到一个 `state` 对象里。
