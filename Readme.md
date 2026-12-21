# 野餐垫上的作品集 · README

> 董倩莲的个人网站 · 《新媒体交互》期末作业（assignment5）

## 一句话介绍

把简历与作品做成一场草地野餐——点开野餐垫上的每一件物品，翻看我的故事。

## 在线地址

- **网站（GitHub Pages）**：https://doanan11.github.io/assignment5/
- **GitHub 仓库**：https://github.com/doanan11/assignment5
- **首页上的仓库入口**：野餐垫右下角的 GitHub 小盒子，点击（或点开盒子）直接进入仓库

## 项目概览

- **主题**：草地上的野餐垫 × 个人简历 + 作品集
- **视角**：斜俯视的 3D 场景，先看到蓝天、白云、树林与草地，野餐垫平铺其上，物品散落垫上
- **技术**：HTML + CSS + JavaScript + three.js（光斑 / 花瓣 / 视差粒子）
- **风格**：C4D / Blender 渲染质感，暖黄绿自然色调，真实材质与光影
- **内容**：1 份简历（手账卡 + 简笔画头像）+ 4 个代表作 + 2 个 AI 短视频 + 5 张摄影作品 + 技能 / 联系 / 关于 + GitHub 仓库小盒子

## 目录结构

```
assignment5/
├── index.html          # 首页：野餐垫场景（简历手账 / 信封 / 手机 / 相机 / GitHub 小盒子）
├── index01.html        # 简历详情（简笔画笑容头像）
├── index02.html        # 作品集（4 个作品 + 2 个 AI 短视频 + 5 张摄影作品）
├── index03.html        # 技能清单 + 兴趣 + 推荐歌单
├── index04.html        # 联系我（含 GitHub 仓库卡片）
├── index05.html        # 关于我（简笔画头像 + GitHub 仓库卡片）
├── index06.html        # 文档原文全文 + 摄影作品 + GitHub 仓库卡片
├── css/
│   ├── style.css       # 首页样式（场景 / 热点 / 简历手账 / GitHub 小盒子 / 弹窗）
│   ├── pages.css       # 二级页统一样式（含摄影相册、歌单、仓库卡片）
│   └── loader.css      # 加载动画样式
├── js/
│   ├── three.min.js    # three.js r128（本地，离线可用）
│   ├── particles.js    # 光斑 / 花瓣 / 浮尘粒子
│   ├── main.js         # 热点交互 / 弹窗内容（含兴趣歌单、摄影作品）/ 视差
│   └── loader.js       # 加载动画控制
├── images/
│   ├── picnic-c4d.png          # 野餐场景主图
│   ├── avatar-doodle.svg       # 简笔画笑容头像（棕发、圆框眼镜、黄裙）
│   ├── 送王船插画.jpg          # 作品 01 真实插画
│   ├── work-wechat-cover.jpg   # 作品 02 推文封面
│   ├── work-web.jpg            # 作品 03 网页截图
│   ├── work-blog.jpg           # 作品 04 博客截图
│   ├── 手绘公园背景.png        # 加载页背景
│   └── photos/                 # 5 张摄影作品（photo-01 ~ photo-05）
├── videos/
│   ├── ai-short-01.mp4         # AI 作品 01（00:16）
│   ├── ai-short-02.mp4         # AI 作品 02（00:32）
│   └── poster-01/02.jpg        # 视频封面
├── works/
│   ├── opinion-leader/         # 作品 03 可交互网页（直接打开）
│   └── blog/                   # 作品 04 个人博客 doanan（直接打开）
├── preview.png         # 首页预览图
├── 全部代码汇总.md     # 全部源码与文档汇总
├── Readme.md
├── Brief.md
├── PRD.md
├── Plan.md
├── Design.md
├── Skills.md
├── Agent.md
└── Handoff.md
```

## 本地运行

```bash
cd assignment5
python -m http.server 8099
# 浏览器打开 http://localhost:8099/index.html
```

> 说明：three.js 已下载到本地，无需联网即可运行。

## 交互说明

| 操作 | 效果 |
| --- | --- |
| 打开首页 | 先播手绘小人奔跑加载动画，再进入 C4D 野餐场景 + 呼吸光点 + 飘落花瓣 + 光斑粒子 |
| 鼠标移动 | 光影 / 粒子轻微视差跟随 |
| 悬停物品 | 光点放大、涟漪加速、显示提示；悬停信封时信封轻微上浮；悬停 GitHub 小盒子时盒盖掀开 |
| 点击简历手账 | 不再是一张薄纸：牛皮底板 + 金属夹 + 和纸胶带，写有姓名、学校方向、经历、技能、兴趣、作品、推荐歌单与邮箱；点击直接打开原来的简历页 `index01.html` |
| 点击信封 | 弹出联系方式（邮箱、邮件按钮、更多联系入口） |
| 点击手机 | 弹出两个 AI 短视频，可直接播放 |
| 点击相机 | 弹出 5 张摄影作品（红与石、城墙下的巴士、花与灯、暮色里的玉兰、草叶上的水珠），点击可看原图 |
| 点击耳机盒 | 弹出兴趣清单 + 推荐歌单：《Ditto》《才二十三》《临安初雨》 |
| 点击拍立得 / 笔记本 | 弹出作品详情，含真实插画 / 推文封面 / 网页截图与打开按钮 |
| 点击 GitHub 小盒子 | 新窗口打开仓库 https://github.com/doanan11/assignment5 |
| 顶部导航 | 进入简历、作品集、技能、联系、关于、全文页 |
| 作品集页 | 4 个作品 + 2 个 AI 短视频 + 5 张摄影作品均可点缩略图或按钮打开真实原图、公众号推文、网页作品、博客、视频与照片 |
| 野餐垫挂件 | 伯恩山犬挂件为场景装饰，悬停有光点提示 |

## 作者

董倩莲 · 西北大学新闻传播学院 · 网络与新媒体（智能传播方向）· 大二
邮箱：ssdd1234455@163.com
GitHub：https://github.com/doanan11
