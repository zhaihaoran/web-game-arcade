# 飞猫中队 · 云海大冒险

一款横跨五片空域的卡通纵向射击小游戏。用浏览器打开 `dist/index.html` 即可离线游玩。大厅的「准备出击」可选择出击战机，从晴风群岛开始，每张航区卡片也可以作为独立起点。

## 战机与永久成长

红翼一号是单发激光机，青隼双尾以双发动机携带追踪导弹，蜜蜂短翼是使用扇形散弹的双翼机。三机初始均可驾驶，基础耐久均为 3 格。选机时即确定专属武器，每次新出击从局内火力一级开始。

零件由全队共用，首进机库有 20 个零件。每个航区按本次实际击落数结算，每 3 架折合 1 个零件，击败首领另奖 12、15、18、21、24 个。通关、迫降和主动返航均可入账。重试会重打当关，每次实际战斗只结算一次。已入库零件和每架飞机的改装保存在当前浏览器。

| 单机改装 | 每级效果 | 各级零件成本 | 满级 |
| --- | --- | --- | --- |
| 机体加固 | 最大及出击耐久 +1 格 | 20、44 | 5 格 |
| 主炮强化 | 专属主武器基础伤害 +8%（累加） | 18、34、54 | 124% |

## 五个航区

每关先穿过五波编队，再迎战首领。五关依次出动 65、75、85、95、105 架小怪。清场较快会提前引出下一波。首领低于半血时会缩短攻击间隔或追加弹幕。

| 航区 | 小怪与编队 | 首领 | 弹幕与应对 |
| --- | --- | --- | --- |
| 晴风群岛 | 护目蜂和信天鸥排成 V 字 | 泡泡上校，戴皮帽的河豚 | 鼓起脸后吐出两颗大泡泡，每颗会分裂成三颗水珠。提早横移能避开分裂处。 |
| 雷鸣海湾 | 飞鱼仔和伞帽水母从两翼交叉 | 霹雳大钳，挥舞双钳的螃蟹 | 举钳锁定两条航道，虚线亮起后才落雷。离开标记的航道，同时留意钳间的扇形电火花。 |
| 仙掌峡谷 | 铜壳甲虫和仙掌球交错俯冲 | 仙掌警长，戴牛仔帽的仙人掌 | 扔出五枚回旋刺果。刺果向下减速后折返，先后两次经过同一高度。 |
| 月影港口 | 夜航蝠和灯笼幽灵横向摆动 | 墨墨船长，戴眼罩的乌贼 | 喷出留有缺口的墨环，每圈发射角度和弯曲方向都会改变。跟着缺口移动有利于保持输出。 |
| 日轮空城 | 星芒球和发条雏枭轮换前四关阵形 | 发条枭王，胸口带钟面的猫头鹰 | 齿轮弹先向外展开，再悬停，指针显示恢复运动时的方向。半血后追加瞄准星弹。 |

## 航路障碍

顶部三角箭头提示障碍即将进入的位置。晴风群岛有条纹拦航气球，仙掌峡谷有浮岩，日轮空城的齿轮会横向摆动。这些障碍会挡住双方普通火力，可绕行或短暂借作掩护，接触本体会损失护盾或耐久。雷鸣海湾和月影港口以感应浮雷为主，其他航区后段也会混入浮雷。接近浮雷时红灯闪烁，倒数结束后向四周射出星弹。可以提前击破，也可用星爆清除。

## 飞机与补给

- **驾驶**　方向键、WASD 或按住战场拖动，飞机自动开火。中央亮点是受击位置。初始三格耐久，每次受伤后短暂无敌。
- **出击配装**　在起飞简报里选机。整次飞行使用该机的专属武器。
- **激光**　穿过同列目标，每束激光对同一目标生效一次，满级升为双束。
- **追踪导弹**　双侧发射，持续转向最近的敌机。横移躲避时仍可追敌。
- **散弹**　随火力等级从三路提升到五路、七路。远处覆盖宽，近处可以多发命中。
- **护盾和火力增强**　接住带盾牌或双箭头的补给。护盾挡一次伤害，火力增强升级本次携带的武器，最高三级。航区会定时空投，连续击落小怪也有额外掉落。
- **星爆**　以满能量起飞。战场右下角的小圆环显示充能进度，圆环亮金色时按空格或点击它清除当前敌弹，打击全场敌人并短暂无敌。飞行时间、击落小怪和火力增强补给都能充能。
- **关间整备**　收复航区可修复一格耐久。武器、火力、护盾、星爆能量和总分可带到下一关。重试时恢复到本关起点的配置。各关最高分保存在当前浏览器。

## 设计参考与美术

《雷电 IV》的激光与追踪导弹提供了武器分工的参考。三种武器各有一架固定搭载的飞机，贯穿、追踪和散射各有适合的走位。[《Raiden IV: OverKill》操作手册](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/323460/manuals/raiden4overkill_manual_digital.pdf)

《Sky Force Reloaded》的能量盾和 Mega Bomb 提供了攻防道具的参考。本作把护盾做成碰触拾取，把星爆做成可反复充能的主动技能。[Infinite Dreams 游戏介绍](https://play.google.com/store/apps/details?hl=en_US&id=pl.idreams.SkyForceReloadedTV)

封面用内置 ImageGen 生成，成图位于 `dist/poster.webp`，游戏厅缩略图位于 `cover.webp`。飞行猫、小怪和首领的战斗精灵由 Canvas 绘制，航区卡片复用首领的战斗造型。

<details><summary>封面绘图提示词</summary>

Use case: illustration-story. Asset: text-free wide horizontal panoramic hero illustration for a Chinese arcade flying game 'Sky Paws'. Landscape 3:2 or wider. Original exuberant 1930s aviation adventure travel-poster cartoon, vintage screenprinted gouache comic cover, thick lively deep petrol-blue ink outlines, warm ivory distressed paper flecks, bold flat cel-shaded colors, turquoise tropical sky with rounded cream cumulus clouds, teal island scenery and a small distant lighthouse. Composition specifically for text overlay: left 43 percent is uncluttered pale turquoise sky with a few distant tiny clouds and ocean along bottom. The main subject is beautifully framed on the RIGHT half: extremely cute smiling cream-and-orange tabby cat pilot with brown leather aviator cap, round golden goggles up, red scarf streaming in wind, flying a chunky bright vermilion red single-engine propeller airplane banking towards the viewer angled nose pointing lower LEFT, foreshortened yellow propeller spinner and navy spinning propeller, bold cream wing stripes and a star roundel. A looping curved white vapor trail behind it. On upper far right one tiny mischievous yellow goggle-wearing bee drone as distant opponent. Crisp professional painterly arcade key art, a sense of flight and sunlit joy, collectible vintage toy box illustration, no words, no typography, no letters, no numbers, no graphic framing. Plane and pilot are completely inside the frame.

</details>
