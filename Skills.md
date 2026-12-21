# Skills · 技能与工具文档

本文档记录两类技能：一是网站作者董倩莲的个人技能（内容来源），二是本项目用到的技术技能（实现说明）。

## 一、作者个人技能（内容来源）

| 技能 | 说明 |
| --- | --- |
| 写作 | 具有编写能力，能独立完成新闻写作与短篇小说的构思与写作 |
| 剪辑 | 较为熟练运用剪映，具备剪辑能力与审美水平 |
| AI 工具 | 熟练掌握热门 AI 工具，如 WorkBuddy、Codex 等 |
| 短剧创作 | 具备单人独自生产短剧的能力，正在创作原创短剧 |
| 新媒体运营 | 掌握 135 编辑器，可独立完成公众号推文制作 |
| 摄影 | 喜欢拍照，喜欢浓郁的色彩，正在提高拍照技术中（作品集收录 5 张摄影作品） |
| 兴趣 | 写短篇小说、听 R&B / 纯音乐、打乒乓球；偏好 Y2K / 极简风；推荐歌单《Ditto》《才二十三》《临安初雨》 |

> 来源：《新媒体交互.docx》用户提供的个人简介。

## 二、项目技术技能栈

### 前端基础
- **HTML5**：语义化结构（header / main / nav / button）
- **CSS3**：变量、渐变、动画、backdrop-filter、clamp 响应式
- **JavaScript**：DOM 事件、requestAnimationFrame、对象化内容管理

### 3D / 动效
- **three.js r128**：Points + ShaderMaterial 光斑、CanvasTexture 花瓣、PerspectiveCamera 视差
- **GLSL**：顶点着色器做粒子漂移，片元着色器做柔光与明灭
- **CSS 3D**：场景与热点的层级、transform 视差

### 视觉生成
- **ImageGen**：生成 C4D / Blender 渲染质感的野餐场景主图
- **PIL / Pillow**：生成坐标网格辅助热点定位、修补图片水印

### 工具与协作
- **WorkBuddy**：提示词打磨、图片生成、代码编写、文档整理
- **豆包**：AI 插画《送王船》的对比生成
- **Codex**：辅助工具

## 三、构建与部署

- **本地预览**：`python -m http.server 8099`
- **已部署**：GitHub Pages（https://doanan11.github.io/assignment5/），仓库 https://github.com/doanan11/assignment5
- **依赖**：three.js 已本地化，无外部运行时依赖
