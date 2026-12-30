# 潮痕之上 · Above the Tidemark

[**进入山谷　↗**](https://icesource.github.io/above-the-tidemark/)　·　[下载离线版](https://github.com/Icesource/above-the-tidemark/releases/download/v2.0.0/Above-the-Tidemark-Web.zip)　·　[Blender 工程与原图](https://github.com/Icesource/above-the-tidemark/releases/tag/v1.0.0)　·　[创作记录](潮痕之上/创作记录.pdf)

> 潮水退入谷底，山门的铜针还停在最后一次涨潮的刻度上。

[![浏览器实景，守潮人站在旧岸，看向雪山之间的悬塔。点击开始漫游](docs/cover.jpg)](https://icesource.github.io/above-the-tidemark/)

## 行旅版

**按 W 迈出第一步，按住 Shift 奔跑。** 拖动鼠标可以看向四周。手机上用左侧摇杆移动，滑动右侧画面转头，点奔跑键切换速度。

山门外有两条路。沿系着红绸的路灯下山，穿过冷杉林，走上镜湖的木栈桥。按 **F** 登上归帆号。船会沿峡谷穿过断渡槽，约 51 秒后靠岸。在白石潮坛再按 **F**，就能踏上湖面上方 1,128 米的悬塔外廊。

想留出手来转动镜头，可以按 **G** 或从行旅图选择「循灯下山」。用方向键或摇杆就能随时接回控制。也可以偏离小径，去西风回廊看雪山，去日晷台拨动铜针，或在鸣钟草甸敲响铜钟，看林中的白鸟飞过塔身。

| 动作 | 键鼠 |
| --- | --- |
| 漫步、奔跑、跳跃 | WASD 或方向键移动，按住 Shift 或用 C 切换奔跑，空格跳跃 |
| 看向四周 | 拖动鼠标或按 Q / E，滚轮缩放，R 回正 |
| 认路 | M 打开行旅图，选择九处落脚点，1 返回山门，G 循灯下山 |
| 交互 | F 敲钟、拨动日晷、登船、直接靠岸、登塔或返回。沿潮坛南侧石栈桥可以乘船返程 |
| 光与声 | T 在白昼和黄昏之间切换，V 开关环境声，默认静音 |
| 拍照 | P 进入取景模式，可隐藏守潮人。J 保存无界面的 PNG，H 单独隐藏界面 |
| 操作与设置 | K 或 Esc 打开设置，可选画质和全屏 |

| 西风回廊 | 乘归帆号渡湖 |
| --- | --- |
| ![阳光落在断拱下的花丛](release/gallery.jpg) | ![黄昏时归帆号驶向白石潮坛](release/passage.jpg) |

以上画面来自浏览器内的取景功能。旧岸山岛上有约 1.88 公里的山径，草甸与林地可以自由走动。湖上的船有固定航线，能转动视角和缩放。白石潮坛、悬塔外廊可步行，远峰和塔的其余部分是远景。

### 在本机游玩

- 使用支持 WebGL 2 的现代浏览器并开启硬件加速。网络版先载入可游玩的山谷，再补齐高清模型和纹理。网络中断时仍可在已加载的场景中漫步。若画面不够流畅，可在设置中选择「流畅」。
- 解压 [行旅版下载包](https://github.com/Icesource/above-the-tidemark/releases/tag/v2.0.0)，直接打开里面唯一的文件 `index.html`。可用 [SHA-256 清单](release/v2.0.0.sha256) 校验压缩包。也可在克隆后的仓库中双击 [docs/index.html](docs/index.html)。离线运行不需要服务器、Node.js 或 Blender。
- 拍照时，桌面端 PNG 长边为 3,200 像素，触屏模式下为 1,920 像素。想保留最细致的山体与刺绣，可以等右上角的高清加载提示消失后再拍。

### 修改浏览器版本

开发使用 Node.js、[Three.js](https://github.com/mrdoob/three.js)、[meshoptimizer](https://github.com/zeux/meshoptimizer) 和 esbuild。仓库已包含烘焙资源。在根目录执行下列命令，打开 [本地预览](http://127.0.0.1:4173/)。

```sh
npm ci
npm test
npm run build
npm start
```

- 执行 `npm run portable`，可在 `proofs/release/index.html` 生成包含完整场景、程序和第三方许可的单文件离线版。
- [山谷与道路](src/land.js) 由地表、角色碰撞、种植和行旅图共用。[移动与镜头](src/walk.js) 和 [循灯路线](src/guide.js) 使用同一套步行逻辑。[骨架](src/rig.js) 驱动人物，脚底随坡面调整，斗篷与飘带跟随风和动作。
- [离线工具](tools) 从原作抽取地貌、建筑、帆船与人物，烘焙遮蔽、两种日照和植被图集。[浏览器渲染器](src/renderer.js) 负责实时光影、湖面反射、模型精度与分批加载。[第三方许可](docs/open-source.txt) 随文件提供。
- 只有更换了原作网格或烘焙方式，才需重新生成资源。在 macOS 备好 Blender 5.2.1、C++17 编译器、`cwebp` 和 Python 3.13 虚拟环境，将 Blender 可执行文件加入 PATH，下载 [Above-the-Tidemark.blend](https://github.com/Icesource/above-the-tidemark/releases/download/v1.0.0/Above-the-Tidemark.blend)，在运行过 `npm ci` 的项目根目录执行下列命令。

```sh
python3 -m pip install -r tools/requirements.txt
bash tools/rebake.sh /path/to/Above-the-Tidemark.blend
npm test
```

## 原作 · Blender 与 Cycles

![守潮人站在旧岸，远处的断塔悬在雪山与镜湖之间](潮痕之上/预览/潮痕之上.jpg)

从山门出发，沿燕鸥的飞行方向望去。三公里外，白石塔基上方悬着一座测潮仪。铜盘的三十二格刻度，在塔冠上成了三十二道尖拱。

[完整工程与原图 · v1.0.0](https://github.com/Icesource/above-the-tidemark/releases/tag/v1.0.0)　·　[六页创作记录](潮痕之上/创作记录.pdf)　·　[建模源码](atelier)

| 作品 | 16 位原图 | 同机位白模 |
| --- | ---: | --- |
| [潮痕之上](潮痕之上/预览/潮痕之上.jpg) | 7680 × 3840 | [山门远眺](潮痕之上/预览/潮痕之上·白模.jpg) |
| [悬潮仪](潮痕之上/预览/悬潮仪.jpg) | 3840 × 6400 | [西崖仰望](潮痕之上/预览/悬潮仪·白模.jpg) |
| [归帆](潮痕之上/预览/归帆.jpg) | 5120 × 2880 | [黄昏渡口](潮痕之上/预览/归帆·白模.jpg) |

### 观看与编辑

从 [v1.0.0](https://github.com/Icesource/above-the-tidemark/releases/tag/v1.0.0) 下载 `Tidemark-Gallery.zip` 并完整解压。用浏览器打开其中的 `潮痕之上/观景.html`。左右方向键切换机位，M 对照白模，F 全屏，1 查看原始像素，0 还原全图。点击画面下方的地名和物件可以直达细节。

用 Blender 5.2.1 LTS 打开同一版本的 `Above-the-Tidemark.blend`。从顶部场景选择器切换机位，按 F12 渲染。三个场景共享群山、悬塔和渡槽，分别保留相机和合成节点。工程内的文本编辑器有完整场景说明。所有网格、材质和几何节点都在工程内，无需外部图片、插件或脚本。

近景花木、树林和岩壁使用几何节点实例。编辑时视口会自动减少实例，渲染时恢复完整密度。三个构图按静帧设计，人物保持固定姿势。初次试渲染可以把输出比例改为 25%，采样改为 32。

## 从源码重建 Blender 场景

在 macOS 上准备 Blender 5.2.1、clang++ 和 zsh，确保命令行能调用 `blender`。在项目根目录执行以下命令，结果写入 `proofs/rebuilt.blend`。

```sh
zsh atelier/build.zsh
blender -b --factory-startup --disable-autoexec proofs/rebuilt.blend --python-exit-code 1 -P atelier/verify.py
```

[渲染脚本](atelier/expose.py) 内附三种机位的命令行示例。原图使用 Cycles 和 Metal，进程内关闭了 Metal 内核优化。下载文件可对照 [SHA-256 清单](release/v1.0.0.sha256) 校验。

![归帆号驶过夕阳下的断渡槽](潮痕之上/预览/归帆.jpg)
