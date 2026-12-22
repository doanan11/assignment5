# Handoff · 交接文档

## 项目状态

个人网站已完成并部署到 GitHub Pages，可本地运行、在线访问与课堂展示。

## 已完成

- ✅ 首页 `index.html`：C4D 野餐场景 + three.js 粒子 + 呼吸热点 + 点击弹窗
- ✅ 二级页 `index01~06.html`：简历 / 作品集 / 技能 / 联系 / 关于 / 原文全文
- ✅ 真实内容填充：来自《新媒体交互.docx》
- ✅ 统一样式：css/style.css（首页）、css/pages.css（二级页）
- ✅ three.js 本地化：js/three.min.js
- ✅ 8 个 md 文档
- ✅ preview.png 预览图
- ✅ 个人简历页（index01）标题与文案统一为“个人简历”，全站“个人简介”已替换
- ✅ 加载页简笔画小人同款头像（images/avatar-runner.svg，瘦削身形黄裙版：窄肩细腰、纤细手臂、长卷发）
- ✅ 草地边牧小狗玩黄色小鸭（index.html 内联 .mat-dog，摇尾 / 歪头 / 眨眼 / 轻拍 / 爱心动效）
- ✅ 手机 / 平板 / 电脑响应式（≤960px 纵向布局 + 快捷入口；加载页手机背景修复；热点 cqw 等比 + 最小 22px 触控）
- ✅ 首页简历手账（内容丰富，点击打开 index01.html）
- ✅ 耳机盒推荐歌单：《Ditto》《才二十三》《临安初雨》，点歌名即可在弹窗内用网易云官方外链播放器直接播放（技能页同样可点播）
- ✅ 5 张摄影作品（images/photos/，相机弹窗 + 作品集页 + 全文页）
- ✅ GitHub 小盒子（垫子正中，点击打开仓库）与各页仓库链接
- ✅ 已推送 GitHub 仓库并开启 GitHub Pages

## 在线地址

- 网站：https://doanan11.github.io/assignment5/
- 仓库：https://github.com/doanan11/assignment5

## 仓库更新方式

```bash
cd assignment5
git add -A
git commit -m "更新说明"
git push
```

GitHub Pages 使用 `main` 分支根目录，推送后 1 分钟左右自动生效。

## 可选后续

1. **联系方式**：`index04.html` 中手机号 / 微信 / QQ 为原文占位“手机号/微信号/QQ号”，拿到具体号码后可替换。
2. **新增摄影**：照片放入 `images/photos/` 后，在 `index02.html` 的 `.photo-gallery`、`index06.html` 与 `js/main.js` 的 `photos` 弹窗中同步添加。

## 注意事项

- 所有页面用相对路径引用资源，部署到子目录也能正常访问。
- three.js 已本地化，无需联网。
- 热点坐标依赖 `.scene` 的 3:2 比例，改动布局时需同步调整 `index.html` 里热点的 `--x` / `--y`；热点尺寸 `--s` 使用 `cqw`（按场景宽度等比），手机端最小 22px。
- 响应式断点统一为 960px（`css/style.css`、`css/loader.css`、`js/main.js` 三处需同步）。
- 小狗小黄鸭 SVG 在 `index.html` 的 `.mat-dog` 内，样式与动效在 `css/style.css`（`.mat-dog` / `@keyframes dd*`）。

## 联系方式

董倩莲 · ssdd1234455@163.com
