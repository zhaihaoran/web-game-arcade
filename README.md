# 网页游戏厅 · Web Game Arcade

一个可以直接在浏览器里玩的小游戏合集。每款游戏有自己的源码、资源和固定地址。[打开游戏厅](https://zhaihaoran.github.io/web-game-arcade/)

| 游戏 | 玩法 |
| --- | --- |
| [日光里的家](https://zhaihaoran.github.io/web-game-arcade/games/sunlit-home/) | [试搭隔断和转角柜](https://zhaihaoran.github.io/web-game-arcade/games/sunlit-home/dining/)，带着选好的搭配从玄关走遍全屋，观察四季的日照。 |
| [二十四节气 · 四时画卷](https://zhaihaoran.github.io/web-game-arcade/games/solar-terms/) | 拖动水墨画卷，赏四季山水、听风雨弦音，读二十四节气与七十二候。 |
| [琥珀山径](https://zhaihaoran.github.io/web-game-arcade/games/pelican-lake-ride/) | 骑过 8.64 公里开放式山径上的七处风景，可分段出发、自由环视并体验昼夜变化。 |
| [ATLAS T-07 · 履带地形试验场](https://zhaihaoran.github.io/web-game-arcade/games/atlas-t07/) | 五款车型、四种地形。可切换第一人称驾驶，也能打开[三维剖视图](https://zhaihaoran.github.io/web-game-arcade/games/atlas-t07/#cutaway)查看部件特写与分解图。 |
| [余烬航线](https://zhaihaoran.github.io/web-game-arcade/games/ember-run/) | 驾驶回收艇穿越三段日蚀轨道，躲开碎片与离子波，回收信标后撤离。 |
| [飞猫中队](https://zhaihaoran.github.io/web-game-arcade/games/sky-paws/) | 选择专属战机挑战五个卡通首领，带回零件，在机库升级耐久与主炮。 |
| [潮汐湾](https://zhaihaoran.github.io/web-game-arcade/games/tide-bay/) | 在手绘海港小镇里建房、扩建街区、飞行探索，进度保存在当前浏览器。 |

## 本地预览

在仓库根目录运行以下命令，将游戏和首页组装到 `_site/`，然后打开终端显示的本地地址。使用 Node.js 22 可与发布环境保持一致。

```sh
npm run build
python3 -m http.server 8000 --directory _site
```

修改游戏源码后，运行 `npm run build:source` 安装各游戏的锁定依赖、重建游戏并生成首页。

## 添加游戏

1. 在 `games/` 下创建一个目录。目录名会成为游戏的网址，例如 `games/moon-run/` 对应线上 `/web-game-arcade/games/moon-run/`。
2. 把静态网页入口放在 `dist/index.html`，将它的资源放在同一目录树下。资源使用相对路径，以便游戏可以部署在子路径中。
3. 如需从源码构建，在该游戏目录中提供带有 `build` 脚本的 `package.json` 和对应的 `package-lock.json`。纯静态游戏可以直接提交 `dist/`。
4. 在游戏目录中添加可选的 `game.json` 和 `cover.webp`、`cover.jpg` 或 `cover.png`。首页会自动发现游戏。省略元数据时，首页使用目录名作为标题。

```json
{
  "title": "游戏名",
  "subtitle": "副标题",
  "description": "一句话介绍玩法。",
  "genre": "游戏类型",
  "controls": "键盘与触屏"
}
```

推送到 `main` 后，GitHub Actions 会重新构建合集并部署到 GitHub Pages。首页模板和样式在 `gallery/`，组装脚本在 `scripts/build-pages.mjs`。游戏内使用的第三方组件和字体许可随游戏保留。
