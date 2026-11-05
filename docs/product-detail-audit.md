# CHX 产品详情页资料盘点

本文件记录 35 个产品详情页的技术字段和资料配置，仅供内部维护，不在网站上展示。

| 产品页面 | 已展示的技术字段 | PDF 配置 |
| --- | --- | --- |
| `product-automotive-oil-seals.html` (汽车油封) | 产品类型、应用部位、密封用途 | 未配置 |
| `product-combined-oil-seals.html` (组合油封) | 产品类型、结构形式、应用部位 | 未配置 |
| `product-composite-seal-rings.html` (组合密封圈) | 产品类型、结构形式、应用部位 | 未配置 |
| `product-dh-dust-seals.html` (DH防尘密封) | 产品类型、安装位置、主要作用 | 未配置 |
| `product-ed-rings.html` (ED圈) | 产品类型、应用部位、资料尺寸 | `product_pdfs/ED圈.pdf` |
| `product-elastomer-elements.html` (弹性体) | 部件类型、应用部位、主要作用 | 未配置 |
| `product-em-series.html` (EM 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-eu-series.html` (EU 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-flat-washers.html` (平垫圈) | 部件类型、应用部位、选型尺寸 | 未配置 |
| `product-glyd-rings.html` (格莱圈 / 斯特封) | 产品类型、密封位置、结构形式 | 未配置 |
| `product-guide-rings.html` (导向带 / 耐磨带) | 部件类型、安装位置、主要作用 | 未配置 |
| `product-high-performance-composite-seals.html` (高性能组合密封) | 产品类型、结构形式、选型依据 | 未配置 |
| `product-ina-oil-seals.html` (INA类油封) | 产品类型、应用部位、密封用途 | 未配置 |
| `product-ktr-couplings.html` (KTR联轴器) | 部件类型、应用部位、主要作用 | 未配置 |
| `product-mya-series.html` (MYA 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-o-ring-kits.html` (O型圈套装) | 产品类型、套装内容、应用场景 | `product_pdfs/O-Ring.pdf` |
| `product-o-rings.html` (O型圈) | 产品类型、资料所列材料、尺寸参数、安装参考 | `product_pdfs/O-Ring.pdf` |
| `product-pdi-series.html` (PDI 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-pdu-series.html` (PDU 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-pneumatic-seal-series.html` (MYA / PDU / PSD / PDI / EM / EU 等系列) | 产品类别、展示系列、应用部位 | 未配置 |
| `product-psd-series.html` (PSD 系列) | 产品类型、参考系列、应用部位 | 未配置 |
| `product-ptfe-composite-seals.html` (PTFE复合密封) | 产品类型、结构形式、应用部位 | 未配置 |
| `product-ptfe-seal-rings.html` (PTFE密封圈) | 产品类型、基材、应用部位 | 未配置 |
| `product-rubber-products.html` (橡胶制品) | 产品类别、应用功能、选型依据 | 未配置 |
| `product-spring-seals.html` (泛塞封) | 产品类型、结构形式、应用部位 | 未配置 |
| `product-steering-gear-oil-seals.html` (方向机油封) | 产品类型、应用部位、密封用途 | 未配置 |
| `product-step-seals.html` (斯特封) | 产品类型、密封位置、结构形式 | 未配置 |
| `product-tc-oil-seals.html` (TC骨架油封) | 油封类型、唇口结构、尺寸标注、应用部位 | `product_pdfs/骨架油封.pdf` |
| `product-u-cups.html` (U型密封) | 产品类型、参考系列、参考材料、尺寸参数 | `product_pdfs/UN.pdf` |
| `product-v-rings.html` (V型圈) | 产品类型、接触方式、应用部位、参考截面 | `product_pdfs/V型圈.pdf` |
| `product-va-vs-water-seals.html` (VA / VS 水封) | 产品系列、密封方式、应用部位、PDF 尺寸字段 | `product_pdfs/V型圈.pdf` |
| `product-va-water-seals.html` (VA 水封) | 参考系列、密封方式、应用部位、PDF 尺寸字段 | `product_pdfs/V型圈.pdf` |
| `product-vs-water-seals.html` (VS 水封) | 参考系列、密封方式、应用部位、PDF 尺寸字段 | `product_pdfs/V型圈.pdf` |
| `product-x-rings.html` (星型圈) | 产品类型、资料所列材料、尺寸参数、安装参考 | `product_pdfs/X-Ring.pdf` |
| `product-y-rings.html` (Y型圈) | 产品类型、密封位置、应用场景 | 未配置 |

## 待补充与核实的资料

- MYA、PDU、PSD、PDI、EM、EU 六个气动系列及系列总览页，仍需核实截面图、材料选项和沟槽尺寸，才能补充更具体的参数。
- 上表标记“未配置”的 25 页暂无产品 PDF。取得核实后的文件后，在对应 `.pug` 文件中配置 `productPdf` 路径，通用模板会自动启用“预览 PDF”按钮。
- 部分油封、复合密封、PTFE、联轴器及橡胶制品页面缺少可核实的材料或尺寸资料，当前只展示已有依据支持的类型、结构、位置或选型字段。
- O 型圈套装页链接的是 O 型圈技术参考 PDF，并非套装明细。若有套装清单，可单独补充。
- V 型圈 PDF 含 VA、VS 截面及尺寸表。TC 与 UN 参考资料包含供应商特定数据；对外写入性能或现货信息前，应核实具体型号。

## 产品图片

以下页面仍沿用现有的通用 `assets/img/portfolio/` 图片：

`product-combined-oil-seals.html`、`product-composite-seal-rings.html`、`product-elastomer-elements.html`、`product-flat-washers.html`、`product-high-performance-composite-seals.html`、`product-ina-oil-seals.html`、`product-ktr-couplings.html`、`product-ptfe-composite-seals.html`、`product-ptfe-seal-rings.html`、`product-rubber-products.html`、`product-spring-seals.html`、`product-step-seals.html`、`product-v-rings.html`、`product-va-vs-water-seals.html`、`product-y-rings.html`.
如需替换，请补充经确认的对应产品照片；本轮保留了原图片路径。
