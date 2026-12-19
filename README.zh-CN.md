# VDGS 项目主页

[English](README.md) · [项目主页](https://xiaobin2001.github.io/VDGS-Web/zh.html) · [OpenReview](https://openreview.net/forum?id=5kyGbB44F3) · [GitHub](https://github.com/XiaoBin2001/VDGS)

**VDGS: Improving Fidelity in Fast 3D Gaussian Splatting Training via Virtual Densification**  
Xiaobin Deng、Changyu Diao、Min Li、Duanqing Xu · ICLR 2027

[英文页](index.html)和[中文页](zh.html)均为静态页面。保留本目录结构即可部署到网站根目录或项目子路径。字体、图表和实验数据均随站点提供，无需构建工具、训练环境或外部脚本。

## 阅读论文

- [测试视角对比](zh.html#comparison)使用论文图 2 的原始 PNG。可以在 Garden、Room、Train 和 Playroom 间切换，选取对照方法后拖动分隔线或使用方向键。
- [单视角评分](zh.html#score)和[可见频率](zh.html#visibility)用示例输入解释计算过程。实验表格列出论文中的实测结果。
- [完整系统主表](zh.html#results)与[受控消融](zh.html#ablations)采用不同的增长和剪枝日程。[Bicycle 对照](zh.html#support)改变 FastGS 门槛和 EAS 像素权重，[探测频率实验](zh.html#sampling)改变评分窗口和探测间隔。

## 维护

[数据来源](asset-sources.json)记录了视角、裁剪坐标与实验设置。各方法应保持相同的裁剪范围和显示比例。修改实测数值时，同步更新中英文页面。

两种语言共用 app.js 和 style.css。调整中文文案后，请检查本地 Noto Serif SC 字体子集是否覆盖新增文字。字体声明随文件保存在 assets/fonts 中。
