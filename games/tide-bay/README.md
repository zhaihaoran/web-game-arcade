# 潮汐湾

[开始游戏](https://zhaihaoran.github.io/web-game-arcade/games/tide-bay/)

潮汐湾是一张为 Little City 制作的海港小镇地图。首次进入时，小镇有双栈桥、喷泉集市、山坡风车和岬角灯塔。可以在集市旁盖房子，点屋顶加层，或按 F 飞进街巷。Esc 返回全景。

游戏会在当前浏览器里自动保存。菜单里的文件导出和导入可以用来备份、换设备或从本地版迁移。生成的分享链接会携带小镇快照。从菜单选择「返回游戏厅」可以切换游戏。

## 来源与重建

游戏引擎、图鉴和音乐来自 Derek Yao 与贡献者的 [Little City](https://github.com/yaoderek/littlecity.io/tree/b8fa39b5779db8dd8d6b21bc5f3175aff5e144a4)。上游版本固定为 `b8fa39b5779db8dd8d6b21bc5f3175aff5e144a4`。许可见 [LICENSE-Little-City.txt](LICENSE-Little-City.txt)。

`潮汐湾.littlecity` 是开局地图，`make-town.mjs` 是生成脚本。`arcade.patch` 对接游戏厅的开局、存档、语言、分享与返回入口。`dist/` 是可以直接部署在子路径下的网页成品。

如需重新构建，请用 Node.js 22.12 或更高版本。在上面的上游提交执行 `npm ci`，然后从本目录运行以下命令：

```sh
node rebuild.mjs /path/to/littlecity.io
```

如修改了地图生成脚本，先执行 `node make-town.mjs /path/to/littlecity.io` 更新开局文件，再重新构建。提交更新后的 `dist/`，游戏厅的发布流程会自动收录。
