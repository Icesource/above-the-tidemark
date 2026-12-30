# 潮痕之上 · Above the Tidemark

> 潮水退入谷底，山门的铜针还停在最后一次涨潮的刻度上。

![守潮人站在旧岸，远处的断塔悬在雪山与镜湖之间](潮痕之上/预览/潮痕之上.jpg)

## 旧岸、西崖与黄昏渡口

从山门出发，沿燕鸥的飞行方向望去。三公里外，白石塔基上方悬着一座测潮仪。铜盘的三十二格刻度，在塔冠上成了三十二道尖拱。

[完整工程与原图 · v1.0.0](https://github.com/Icesource/above-the-tidemark/releases/tag/v1.0.0)　·　[六页创作记录](潮痕之上/创作记录.pdf)　·　[建模源码](atelier)

| 作品 | 16 位原图 | 同机位白模 |
| --- | ---: | --- |
| [潮痕之上](潮痕之上/预览/潮痕之上.jpg) | 7680 × 3840 | [山门远眺](潮痕之上/预览/潮痕之上·白模.jpg) |
| [悬潮仪](潮痕之上/预览/悬潮仪.jpg) | 3840 × 6400 | [西崖仰望](潮痕之上/预览/悬潮仪·白模.jpg) |
| [归帆](潮痕之上/预览/归帆.jpg) | 5120 × 2880 | [黄昏渡口](潮痕之上/预览/归帆·白模.jpg) |

## 观看与编辑

从 [v1.0.0](https://github.com/Icesource/above-the-tidemark/releases/tag/v1.0.0) 下载 `Tidemark-Gallery.zip` 并完整解压。用浏览器打开其中的 `潮痕之上/观景.html`。左右方向键切换机位，M 对照白模，F 全屏，1 查看原始像素，0 还原全图。点击画面下方的地名和物件可以直达细节。

用 Blender 5.2.1 LTS 打开同一版本的 `Above-the-Tidemark.blend`。从顶部场景选择器切换机位，按 F12 渲染。三个场景共享群山、悬塔和渡槽，分别保留相机和合成节点。工程内的文本编辑器有完整场景说明。所有网格、材质和几何节点都在工程内，无需外部图片、插件或脚本。

近景花木、树林和岩壁使用几何节点实例。编辑时视口会自动减少实例，渲染时恢复完整密度。三个构图按静帧设计，人物保持固定姿势。初次试渲染可以把输出比例改为 25%，采样改为 32。

## 从源码重建

在 macOS 上准备 Blender 5.2.1、clang++ 和 zsh，确保命令行能调用 `blender`。在项目根目录执行以下命令，结果写入 `proofs/rebuilt.blend`。

```sh
zsh atelier/build.zsh
blender -b --factory-startup --disable-autoexec proofs/rebuilt.blend --python-exit-code 1 -P atelier/verify.py
```

[渲染脚本](atelier/expose.py) 内附三种机位的命令行示例。原图使用 Cycles 和 Metal，进程内关闭了 Metal 内核优化。下载文件可对照 [SHA-256 清单](release/v1.0.0.sha256) 校验。

![归帆号驶过夕阳下的断渡槽](潮痕之上/预览/归帆.jpg)
