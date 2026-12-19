# VDGS project page

[简体中文](README.zh-CN.md) · [Project page](https://xiaobin2001.github.io/VDGS-Web/) · [OpenReview](https://openreview.net/forum?id=5kyGbB44F3) · [GitHub](https://github.com/XiaoBin2001/VDGS)

**VDGS: Improving Fidelity in Fast 3D Gaussian Splatting Training via Virtual Densification**  
Xiaobin Deng, Changyu Diao, Min Li, Duanqing Xu · ICLR 2027

The [English](index.html) and [Chinese](zh.html) pages are static HTML. Serve this directory as a site root or a project subdirectory. The pages load fonts, illustrations and measurements locally. No build tools, training environment or external scripts are required.

## Explore the paper

- [Compare test images](index.html#comparison) from Garden, Room, Train and Playroom. The viewer uses the original PNGs behind Figure 2. Choose a baseline and drag the comparison slider or use the arrow keys.
- [Try a split score](index.html#score) and [explore visibility](index.html#visibility). The controls use illustrative inputs. The paper reports the measurements in the tables.
- [See the complete systems](index.html#results) and [controlled ablations](index.html#ablations). The [Bicycle study](index.html#support) changes FastGS gating and EAS pixel weights. The [probe study](index.html#sampling) varies the scoring window and stride.

## Maintain the site

The [source index](asset-sources.json) records the view IDs, crop coordinates and experimental settings. Preserve the same coordinates and scaling across methods. Keep numerical changes in sync across both pages. The main table uses a different growth and pruning schedule from the ablations.

The two pages share app.js and style.css. Changing Chinese text may require rebuilding the local Noto Serif SC subsets. Font notices accompany the files under assets/fonts.
