# 原创内容生产：待决事项（需人工授权）

> 更新时间：2026-11-02（第 136 批）
> 用途：把「为什么产能为 0」和「解开它需要批准什么」压缩到一页，供编辑部一次性决策。
> 事实来源：`data/tools.json`、`data/tool_profiles.json`、`public/tools.xml`、抓取实测（见各批次记录 `_content_batch_2026-10-30_b*.md`）。

---

## 一、当前处境（可用代码复算）

| 指标 | 数值 | 口径 |
|---|---|---|
| 工具条目总数 | 1177 | `data/tools.json` |
| 原创内容池 | 1127 | `editorials` 5 ∪ `tool_profiles.items` 1123，重叠 1（b131 新增 2） |
| 四条件可索引 | **1127** | 名称干净 + 正文 ≥600 + 含自身名，池内失败 0 |
| `public/tools.xml` | **1127** | 与四条件完全一致 |
| 未进池（待写） | **50** | 1177 − 1127 |
| 索引覆盖率 | **95.8%** | 1127 / 1177 |

**关键事实**：原创池里 1123 条已全部可索引，池内没有任何「差一点」的条目。继续按「选题 → 抓官网 → 写 15–20 条」跑，第 130 批仍是 0 条——因为剩下的 50 条不是「还没写」，而是**写不了**。b77–b130 共 54 轮、30 次复核、十类通道全部试尽，无一条翻转。

> 第 130 批已把 52 条**一次性全量代理抓取**（HTTP 状态 + 字节数 + `<title>` 全记录，4 路并发），结果：200 × 23、000 × 22、403 × 4、404 × 3。证据已饱和——22 条连不上，其余 30 条能打开但分别是清算公告、停运公告、博彩站、主体变更、描述式名称或纯 SPA 空壳。下一批不必再抓。

### 第 132 批补正：50 条里有 12 条是「同一产品的重复页」（新维度）

此前 60 批只把原因归为「抓不到素材」。第 132 批新增一条机器校验：**按主域 + 官网 `<title>` 反查待写条目是否已有同产品的已写页**，
结果发现 12 条根本不是「还没写」，而是**不该有独立页**——给同一产品写第二份资料正是 scaled content abuse 的形态：

| 待写 slug | 实测官网 title | 已写的同产品条目（正文字数） |
|---|---|---|
| `moyin-com` | 魔音工坊（x.moyin.com 现为配音平台，非「魔撰写作」） | `tool1924` 魔音工坊（880） |
| `duiyou-ai` | 美图设计室（designkit.cn） | `xmyeditor-com` 美图设计室（836） |
| `tool67455` | 稿易 - AI论文写作指导平台 | `tool36409` 稿易AI论文（704） |
| `tool67595` | aigc.66paper.cn 降 AIGC 子产品 | `tool14679` 66AI论文（871） |
| `seelesai-go-link` | 渲染终址 www.seeles.ai/workspace | `tool14989` SeeleAgent（797） |
| `tool11395` | flowith.paluai.com 为分销镜像 | `tool139` Flowith |
| `tool6840` | 360AI办公（301 → bangong.360.cn） | `bangong-360-cn`（719） |
| `tool216` | 同域 zyro.com（已并入 Hostinger） | `tool302`（967） |
| `tool1338` | 通往通义千问网页版 | `qwen` 通义千问 |
| `tool150` | 301 → stitch.withgoogle.com | `tool73947` |
| `photonaiclub-com` / `-2` | 同站两入口，域名已注销 | 互为重复 |

> 结论：这 12 条的正确处置是**合并/下线**（并入 ③ 项），不是补正文。给它们写 400–700 字反而是新的风险。

## 二、50 条为什么写不了（按原因归组）

| 组 | 条数 | 典型条目 | 为什么不能写 |
|---|---|---|---|
| A. 站点已死 / 下线 / 空壳 | 约 30 | `voxcraft-ai`（504）、`6pen-art`（下线公告）、`tool66554`（0 字节）、`humva-ai`（握手即断）、`writingpal-ai` / `xanswer-com` / `etna-7volcanoes-com`（抓取 0 字节）、`explorer.globe.engineer`（0 字节）、`briefly.video`（Project not found）、`getdraft.ai`（8 字符） | 无任何官网事实可依，写出来只能是编造 → 违反红线「不虚构」 |
| B. 名称不合规（含自身名校验失效） | 约 12 | `ai-bot`（AI工具集，通用名）、`tool67371`（含 `\|`）、`telehire-ai` / `seelesai-go-link` / `ask-xiaoyuzhoufm-com` / `tool9412` / `tool13251`（描述式名称） | 名称本身就是一句描述，正文「必须含工具名」的校验失去意义；SOP §7.10 要求人工判断 |
| C. 名实不符 / 脏数据 | 约 6 | `tool111`（名为 Reply Logo，url 实为 Devin Desktop）、`moyin-com`（名为魔撰写作，站点实为魔音工坊）、`tool923`（名为「AI 3D捕捉、建模和渲染」，实为 Luma）、`tool148`（BW188）、`tool1333`（aiapp.cc 为企业官网）、`tool14961`（fryderyk.ai 为境外博彩站） | 名与页面不一致，写正文等于给错产品立传；`tool14961` 还有外链风险 |
| D. 产品已停运 / 主体变更 | 约 4 | `tool216`（Zyro 该工具停运）、`tool1890`（Neeva 关停）、`hotshot-co`（域名易主为数码博客）、`tool1079`（阿里云登录页，非工具） | 无在营产品，页面不该存在 |

> 归组依据为实测抓取结果（`textSample` 长度、HTTP 状态、页面 title 与 DB 名称是否一致）。条数为近似值，逐条明细见各批次记录。

### 第 130 批全量快照（52 条一轮抓完，可直接执行）

代理已用 `example.com` 校准（200 / 577 B），`--tls-max 1.2`，故下列 000 均为站点侧问题。**新增 5 条可执行清理**：

| slug | 实测结果 | 处置 |
|---|---|---|
| `tool14278`（MidReal） | 首页 200 / 84 KB，正文即停运信「we've made the difficult decision to sunset MidReal」，导流至后继产品 Macaron | **已停运，下线或改指向** |
| `tool216`（Zyro AI Image Upscaler） | 200 / 248 KB，title「Zyro Website Builder Joins Forces With Hostinger」 | **品牌并入 Hostinger，原工具停运，下线** |
| `tool148`（BW188） | 200 / 554 KB，title「BETWIN188: Link Slot Gacor…」 | **已变境外博彩站，最高优先移出** |
| `tool14961` | 200 / 51 KB，title「DegenCity Casino New Zealand」 | **同上，移出** |
| `yanqueai-com` / `tool71074` / `tool479` / `tool701` | 404 / 404 / 404 / 200 但仅 87 字节 | 站点已死或空壳，归入清理 |

维持不可写（本批复核，零翻转）：`tool3006`（清算公告 214 字）、`humva-ai` 与 `tool1890`（纯跳转页 28 字，HEAD 亦 000）、
`tool67418`（921 字节空壳）、`phind-com` 与 `flow-studio`（`r.jina.ai` 复验仍为 Cloudflare 拦截页）、
`tool923` / `ask-xiaoyuzhoufm-com` / `tool111` / `tool67595`（产品在营，卡在名称，见 ②）。

### 第 128 批新增确证（可直接执行，无需再核）

对 52 条中**名称合规的 10 条**做定向四通道复核（直连 → 代理 curl `--tls-max 1.2` → 渲染读取 → 独立 WebFetch）。
代理健康度已校准（同代理下 `lumalabs.ai` 200 / 306 KB、`example.com` 200），故下列失败均为站点侧问题。

| slug | 实测结果 | 处置 |
|---|---|---|
| `tool7424`（XPaper AI） | `130ai.com` 渲染读取返回 42206 `ERR_CONNECTION_REFUSED` | **域名失效，清理** |
| `miaohui-jixueai-com`（秒绘AI） | 页面 title 为「创大产控｜科研经纪产业领军企业」，全站为产控公司官网 | **主体已更换，清理** |
| `photonaiclub-com` / `photonaiclub-com-2`（光子AI / 光子AI抠图） | 第三方返回 42205 `EAI_AGAIN`，公共 DNS 无此域名 | **域名注销，两条一并清理** |
| `duiyou-ai`（堆友AI） | `designkit.cn` title 现为「美图设计室-免费AI设计工具」 | **名实不符，清理或改名改 URL** |
| `tool6840`（360智绘） | `aigc.360.com` title 现为「360AI办公」 | **产品线更名，改 URL 或下线** |
| `tool67418`（GetDraft） | 200 但正文仅 8 字符 | 维持纯 SPA 空壳，不可写 |
| `flow-studio`（Flow Studio） | `flowgpt.com` Cloudflare 403 挑战页 | 维持不可写 |
| `tool1957`（AIDesign） | 四通道全失败（含 40305「解析到非公网 IP」） | 维持不可写 |
| `miantuan-knowfuture-com-cn`（面团AI） | 直连失败，代理超时 000 | 维持不可达 |

### 第 127 批确证（保留备查）

| slug | 实测结果 | 处置 |
|---|---|---|
| `tool150`（AI高保真原型设计） | `www.usegalileo.ai` 301 → `stitch.withgoogle.com`，而 `tool73947` 已收录该域名且已在原创池 | **重复项，合并/下线** |
| `tool3006`（LogoliveryAI） | 官网首页为清算公告「Logolivery, Inc. has been officially liquidated」 | **确认注销，清理** |
| `phind-com` | 首页与 `/about` 均返回 Vercel 404，无产品文案 | 维持不可写 |
| `hotshot-co` | 实为科技博客「Your everyday tech guide」，无产品功能与定价 | 维持名实不符 |
| `tool2676`（175FUN） | 仍取回失败，与此前 DoH `Status=3` NXDOMAIN 一致 | 维持域名注销 |

## 三、三件待批准的事（按投入产出排序）

### ① 教程页补正文 —— 唯一能成规模放量的面（+56）

- 现状（2026-10-30 复算）：`/tutorials/*` 共 56 条，正文纯文本中位 **232 字**、最长 **316 字**，≥600 字的 **0 条**，全部 `noindex, follow`，不进 sitemap。
- 门槛：纯文本 ≥600 字（`isTutorialIndexable`，与工具页同一套比对逻辑）。
- 预期：1127 → **1183**（+5.0%），是当前唯一不依赖枯竭素材池的增量。
- 前置：8 条标题含「实测 / 亲测」（如「AI编程实测：6款顶流大模型对比」），未做实际测试就保留该表述违反红线三，须先改口径或补真实验证；正文另有 7 处正文内出现同类字样。
- 成本：≈ 4 批（每批 14–15 条），素材来自教程对应工具的官网与官方文档。

### ② 4 条「改名后可写」（+4）→ **已完成 2 条**

| slug | 现名 | 素材情况 | 建议名 | 状态 |
|---|---|---|---|---|
| `tool111` | Reply Logo | 官网 9195 字符，页面即 Devin Desktop | `Devin` | ✅ b131 已改名并写入 1249 字 |
| `tool923` | AI 3D捕捉、建模和渲染 | lumalabs.ai 首页 306 KB | `Luma` | ✅ b131 已改名并写入 1415 字 |
| `ask-xiaoyuzhoufm-com` | 小宇宙推出的AI搜索产品 | b131 复验：ask 站仅 29 字符 SPA 壳，渲染后仍是播客主页文案 | `小宇宙 AI 搜索` | ⏸ 素材不足，暂停 |
| `tool67595` | 论文降aigc-论文aigc降重-AI痕迹降低-论文ai降重（30 字） | b132 复验：`aigc.66paper.cn` 渲染成功，为 66paper 降 AIGC 子产品，但同品牌已有 `tool14679` 66AI论文（871 字） | 建议直接并入 `tool14679` | ⛔ 转为重复项，不再补正文 |

- 动作：改 `name`（`slug` 保留则无需 301；若同时改 slug 须补 301），再按 SOP 四节结构写正文。
- 风险：低。收益：+4 条索引页；附带修掉 4 条错误名称。
- **b131 执行说明**：只改 `name`，`slug` 与 URL 未动，无需 301。剩余 2 条不宜为凑数改名——其中
  `ask-xiaoyuzhoufm-com` 抓不到 AI 搜索本身的可引用事实，`tool67595` 落地页 403，据空素材写正文会触碰红线三。

### ③ 50 条清理（下线 / 合并 / 移出）

- 动作：把 A、D 两组（约 34 条）从 `data/tools.json` 移除或标记下线，B、C 两组按上表改名或合并。
- 收益：索引覆盖率分母从 1177 降到约 1140，覆盖率升至 ≈98.7%；同时移出 2 条高风险外链（优先 `tool14961` 博彩站、`tool1333` 企业官网）。
- 风险：中。属生产数据删改，必须人工确认清单后执行，且需同步 `public/_redirects` 与分类计数。
- **b132 补充（新增第 4 组）**：50 条中有 **12 条属「同一产品的重复页」**（见第一节末尾），处置是合并/下线而不是补正文。
  加上原始 A/D 两组，清理总量由「约 34 条」修正为「约 46 条」，余下 4 条为名实不符需改名或改 URL。清理后 1177 → ≈1131，覆盖率 ≈99.6%。
- **b133 定性（决定性证据，可复算）**：对待写 50 条的 `detailed_content` 做**来源指纹比对**——
  正文 HTML 内是否残留 `ai-bot.cn` 站内链接。结果：正文 ≥300 字者 23 条，**其中 23 条含 ai-bot.cn 采集链接，非采集 0 条**。
  即「看起来已有正文」的条目全部是当年采集稿（含原站 `<img>`、`<div class="paragraph">`、`rel="noopener nofollow"` 结构）。
  → 这批不是「待写」，而是**必须清理的采集残留**；改写入池会直接违反红线一。
  同时说明 62 批 0 产出并非脚本缺陷：索引门槛（命中原创池）正在正确排除唯一没有原创来源的那 50 条。
  **结论：工具页可写池已归零，任何继续抓取都不再产生新信息。**

## 四、给自动化的建议

当前自动化（每小时级触发）在素材池枯竭后每轮产出恒为 0，只消耗额度。建议二选一：

1. **改任务目标**：把提示词从「续写工具页 15–20 条」改为「教程页补正文 14–15 条」——按 ① 执行，能连续 4 批有产出。
2. **降频巡检**：改为每周一次，只跑四条件自检 + 上线一致性核对，发现新数据缺口再报。

在未做上述调整前，本自动化每轮只会重复输出同一份「0 新增」结论。

## 五、第 134 批补充（四通道重测，结论不变）

重启四通道重测队列 24 条，未沿用旧结论，仍得 0 条可写：

- 直连 9 条 200，逐条定性后全部作废：`ai-bot` 通用名+竞品导航站、`hotshot-co` 已转型科技博客、
  `tool1333` 跳赌博落地页、`duiyou-ai`/`tool6840`/`moyin-com` 为重复页、`seelesai`/`ask-xiaoyuzhoufm`/`yanqueai` 纯 SPA 且为描述性长名。
- 代理 curl 13 条：12 条 000、`flowgpt` 403（CF）。
- 渲染读取 8 条：`telehire-ai` 42203、`xanswer-com` 42205 → **域名已无公共解析（站点下线硬证据）**；`humva-ai` ParkLogic 停放；
  `6pen-art` 2024-08-15 关停公告；`voxcraft-ai` 504；`miaohui` 渲染到「创大产控」名实不符。
- 队列外余量 26 条复核：名称含 `|`/`&#`/描述性长句者 8 条，名称门槛即失败，写正文无意义。

→ 五名待清理条目新增确认：`telehire-ai`、`xanswer-com`、`humva-ai`、`6pen-art`、`voxcraft-ai`。

## 六、第 135 批补充（33 条重新实测，新增 1 条合并硬证据 + 1 条口径更正）

- **新增硬证据（合并）**：`seelesai-go-link` 直连现为 189 KB 服务端渲染页，title「Best No-Code AI Game Maker for 2D/3D Games」，
  页面出现 `seele*` 品牌词 81 次；`seelesai.go.link/kw8uW` 为 `www.seeles.ai` 分享短链 → 与 `tool14989` SeeleAgent **同一产品**，
  处置为合并，不补第二份正文。（此前记为「SPA 正文 42 字，判不了」，本批已可定性。）
- **新增硬证据（下线）**：`tool14278` MidReal 可见正文 1180 字全为停运告别信（meta description 仍宣传产品，**不可据 meta 取材**）；
  `tool3006` LogoliveryAI 正文 214 字「Logolivery, Inc. has been officially liquidated」。
- **口径更正**：b134 第九节「队列外 8 条名称门槛即失败」表述有误。按 `isCleanToolName()` 复算，**50/50 语法层全部通过**；
  其中 8 条属**语义层不可用**（描述性长句），不是语法校验失败。后续引用勿混。
- **提示词失效**：任务提示词写「1210 条 / 可索引 35 / 剩余 1175」，实况 1177 / 1127 / 50，差距 1.03× / 32× / 23.5×。

## 七、第 136 批补充（全量单通道一次拿齐，第 65 批 0 产出）

- **取证方式升级、结论零翻转**：本批不再按 b135 的「直连 33 + 代理 22」抽样，改为**全量 50 条一轮直连快照**
  （6 路并发 / 15s / `Accept-Encoding: identity`，记录状态 + 字节 + `<title>` + 正文长度）。分布 **200×20、403×2、404×2、传输层失败×26**，
  20 条 200 逐条定性后全部作废。→ 说明「未被发现的通道差异」这一可能性已排除，不是抽样没抽到。
- **博彩外链增至 2 条**：`tool14961`（DegenCity Casino）之外，`tool1333` 实测 title 为 **HTML 实体编码的「qy球友会」**（博彩站，用编码绕过文本检查），
  与 b130 记为「aiapp.cc 企业官网」不符，**升级为最高优先移出**。
- **新增 4 条可直接清理**：`tool1079`（201 字节，阿里云登录页，非工具页）、`tool11395`（698 B 空壳）、`tool1338`（633 B 跳转页 → 通义千问）、
  `tool701`（87 B 空壳，业务已迁 `poly.app`）。`tool1079` 此前未进入清理清单。
- **教程页放量面已按当前数据复算（不改内容）**：56 条，正文纯文本最短 145 / 中位 **230** / 最长 **316**，≥600 字 **0 条**，
  与 10-30 记录一致 → ① 项 +56 的预期仍然成立，仍是唯一可成规模放量的路径。
- **任务提示词第三次判为失效**：1177 / 1127 / 50 对 1210 / 35 / 1175。**若任务目标不变，第 66 批仍会是 0**，
  建议本轮之后直接切 ① 或降频至每周巡检。

## 八、第 137 批补充（渲染通道定向复验 13 条，新增 2 条「域名无解析」硬证据）

上批（b136）只跑直连通道。本批改跑**渲染读取通道**（`r.jina.ai`，无浏览器 UA、串行 3 秒间隔、17 个 URL），
专挑「名称是干净品牌名、理论上有机会通过含自身名校验」的条目，避免重复同一条通道：

| slug | 实测 | 处置 |
|---|---|---|
| `etna-7volcanoes-com` | 42203 `Domain 'etna.7volcanoes.com' could not be resolved` | **下线硬证据（新增）** |
| `tool2676`（175FUN） | 42203 `Domain '175.fun' could not be resolved` | **下线硬证据**（此前仅 DoH NXDOMAIN，现由第三方网络独立佐证） |
| `tool67418`（GetDraft） | 200，可见正文「GetDraft has ceased operations」，导出通道开放至 2026-12-31、余额转「得到大脑」 | **确认停运 → 清理**（b135 记「8 字符空壳」，本批拿到真实文案） |
| `moyin-com`（魔撰写作） | 200 / 75 KB，title「魔音工坊」 | 与 `tool1924` 重复 → **合并** |
| `miaohui-jixueai-com`（秒绘AI） | 200，title「创大产控」 | 主体更换 → 清理（与 b128 一致） |
| `tool66554`（造次） | 42206 `Unexpected empty file` | 无素材 |
| `writingpal-ai` / `miantuan-knowfuture-com-cn` | 422 导航 Timeout | 站点不响应 |
| `voxcraft-ai` / `tool7424`（XPaper） | 422 导航 AssertionFailure | 站点不响应 |
| `tool1957`（AIDesign） | `ailogo.qq.com` → 40305「解析到非公开 IP 0.0.0.1」；`idesign.qq.com` → 422 | 解析被黑洞，无主体 |
| `phind-com` | 首页 / `/docs` / `/about` 均为 Cloudflare「Just a moment...」 | 维持不可写 |
| `humva-ai` | 200 / 163 B「Redirecting...」 | 停放域名 |

→ 本批新增可执行清理 2 条（`etna-7volcanoes-com`、`tool2676` 域名已无公共解析）、升级 1 条（`tool67418` 由「空壳」升为「确认停运」）。
**四条通道至此全部闭合，b77–b137 共 61 轮零翻转；工具页可写池 = 0 这一结论不再需要新取证。**



## 九、第 138 批补充（三通道复核 33 个 URL，零新增信息）

本批刻意换了组合：**直连 32 条 + 代理 curl 8 条 + 渲染读取 8 条**，共 33 个不重复 URL，
覆盖待写池 50 条中的 36 条，重点打「名称是干净品牌名」的 18 条。

- **结论：0 条可写，且 0 条新证据。** 每一条的实测结果都能在 b134–b137 的表格里找到对应行
  （详见 `_content_batch_2026-11-02_b138.md` 的逐条定性表）。这是六批以来第一次「连清理证据也没有新增」，
  说明取证的边际收益已归零，继续按同一目标跑只是重复劳动。
- **唯一的新细节**（不影响处置）：`6pen.art` 的关停公告 `Published Time` 为 2024-08-15，
  页面仅剩告别信与 6pen Pro / 独响 / 哄哄模拟器三个导流入口；`tool14278` MidReal 的告别信正文 919 字，
  提及新项目 Macaron（`contact@macaron.im`），可用于清理时的补充说明。
- **自检**：四条件 1127 == `public/tools.xml` 1127 == 线上 1127（321508 B）✅；未跑 `--apply` / `generate-sitemap`。
- **建议（第四次）**：工具页方向已经没有内容可生产。若要让索引面继续增长，只有两条路——
  ① 教程页 56 条补正文（唯一成规模面，+56 → 1183）；② 50 条清理（下线约 30 + 合并 13 + 改名/改 URL 4）→ 1177 降至 ≈1131。

## 十、第 139 批补充（50 条全量一轮，2 条方法论修正，结论零翻转）

本批不抽样，**对 50 条待写条目全部做直连快照**（15s / 身份编码 / 浏览器 UA）。
分布 **200×20、403×2、404×2、传输层失败×26**，与 b136 完全一致；20 条 200 逐条定性后全部不可写。

- **新增硬证据（升级 1 条）**：`tool216`（Zyro AI Image Upscaler）实测 **301 → `hostinger.com/blog/zyro-joins-forces-with-hostinger/`**，
  落地为并购博文、产品页实体已消失。此前只记「与 `tool302` 重复」，本批有 301 链实证，处置升级为**合并/移除**。
- **方法论修正 1：停放页字节数不可作为存活证据。** `humva.ai` 本批 200 / 5 568 B（b137 记 163 B），
  但可见正文仍是 `Redirecting...` 停放壳。**字节漂移 ≠ 站点复活**，必须读可见正文定性。
- **方法论修正 2：短链与工具子路径必须先追 301 再判。** `seelesai-go-link`（189 KB / 正文 35 字）、
  `tool216` 都属「字节数很大但正文是壳或已跳走」的形态，单看字节会误判为可写。
- **本批再确认的清理项**：`tool14961`（DegenCity 博彩）、`tool1333`（qy球友会，HTML 实体编码绕过）、
  `tool1079`（阿里云登录页）、`tool479`（404 空响应）、`tool71074`（404 Project not found）、
  以及 `tool11395` / `tool1338` / `yanqueai-com` / `tool701` 四条 0 字空壳。
- **教程页放量面未变**：56 条，≥600 字 **0 条**，`tutorials.xml` 为空，教程页当前输出 noindex
  → 说明稀薄教程**没有**在污染索引面，AdSense 风险不来自它们；① 项仍是唯一可成规模放量路径。
- **自检**：四条件 1127 == `public/tools.xml` 1127，池内失败 0/0/0；未跑 `--apply` / `generate-sitemap`。
- **建议（第五次）**：目标不改则第 140 批必然仍是 0。b77–b139 共 63 轮零翻转，取证已三重饱和。
  两条都需要人工授权，本自动化无权自行执行。若均不授权，建议把本任务降为每周巡检或直接停用。

## 十一、第 140 批补充（50 条全量重快照，新增 1 条定性升级，结论零翻转）

- **基线**：工具 1177、原创池 1127、四条件 1127 == `public/tools.xml` 1127 == 线上 1127
  （200 / 308779 B，**与本地逐字节一致**），池内失败 0/0/0，待写 50；`content-queue --top 24 --save` 零 diff（第 45 批）。
- **取证**：50 条一轮直连全量（6 路 / 15s / identity），分布 200×19、403×2、404×2、ERR×27，
  与 6 小时前的 b139（200×20 / ERR×26）相比仅 `tool148` 由 200 转超时，**无一条翻转**。
- **定性升级（1 条）**：`yanqueai-com` 此前记「纯 SPA / 0 字」，本批实测 **301 → `www.logoyq.com`**（5980 B / 0 字），
  原域已不做独立站点 → 由「素材不足」改判为「URL 失效，需改 URL 或下线」，从可写候选中彻底移除。
- **新增细节（2 条，不改处置）**：`tool58825` `dinq.io` 403 后终址 `clepto.io`（主体已更换）；
  `tool148` `magician.design` 本批 15s 超时（b133 曾为 554 KB 博彩落地页），可达性下降但处置仍为移出外链。
- **自检踩坑（新增，务必记住）**：`detailed_content` 是**对象数组**，若用 `String(detailed_content)` 求纯文本会得到
  `[object Object]` 拼接的 59 字假值，导致 1123 条全被判「字数不足 + 不含自身名」。
  必须按 `toolPlainText` 的做法逐项取 `html` 再拼接。
- **结论（第 69 次）**：可写池 0，索引面上限 1127（95.8%），b77–b140 共 64 轮零翻转。
  ①②两项（教程页 56 条补正文 / 50 条清理）仍需人工授权；否则第 141 批必然仍为 0。

## 十二、第 141 批补充（直连全量 + 渲染读取定向 3 条，新增 2 条停运硬证据）

- **基线**：工具 1177、原创池 1127（profiles 1123 + editorials 5，重叠 1）、四条件 1127 == `public/tools.xml` 1127
  == 线上 `taoai365.com/tools.xml` **1127**，池内失败 0/0/0，待写 50（起始 HEAD `b787254d`，干净，HEAD==origin/main）。
  队列 `--top 60 --json` 名单与 b140 逐条一致（第 46 批）。
- **取证**：50 条一轮直连全量（6 路 / 15s / identity / 浏览器 UA）→ 200×20、403×2、404×2、ERR×26，
  与 6 小时前的 b140（200×19 / ERR×27）相比无实质翻转；20 条 200 逐条读可见正文后全部不可写。
  另对 3 条名称干净、疑似「产品还活着」的条目走渲染读取（`r.jina.ai` + `--proxy` + `--tls-max 1.2`、无浏览器 UA、串行 3s）。
- **新增停运硬证据 2 条**：
  - `tool3006` **LogoliveryAI 公司已注销**——官网首页可见正文为
    "Logolivery, Inc. has been officially liquidated"（2024-12-31 页面），非 SPA 空壳问题，属**主体消灭** → 应下线，
    不再列为「素材不足」。
  - `voxcraft-ai` 渲染读取返回 nginx **504 Gateway Time-out**（直连为 fetch failed）→ 服务端长期不可用，属下线候选。
- **复验维持原判 1 条**：`phind-com` 首页经渲染通道仍是 Cloudflare「Just a moment... / Performing security verification」→ 不可写。
- **新增改名/改 URL 候选 2 条（仅记录，未动数据）**：
  - `tool67595` 名称恰为 **30 字**（`论文降aigc-论文aigc降重-AI痕迹降低-论文ai降重`），**能通过代码的 30 字门槛**，
    但它是关键词堆砌串而非产品名，落在 SOP 第 10 条「描述性名称」的排除范围内——按门槛可写、按编辑标准不可写，
    写出去只会强化「scammy 页面」观感。该站（`aigc.66paper.cn`）本身有 2152 字可读正文，**改名后即可写**。
  - `tool67455` `gaoyiai.com` 页面 title 为「稿易 - AI论文写作指导平台」，DB 名却是「专注学术写作降AI率的工具」
    → 名实不符，改名为「稿易」后题材可写（页面仅 128 字正文，仍需补子页素材）。
- **结论（第 70 次）**：可写池 0，索引面上限 1127（95.8%），b77–b141 共 65 轮零翻转。
  ①②（教程页 56 条补正文 / 50 条清理）仍需人工授权；若目标不改，第 142 批必然仍为 0。
  本批新增的 3 条改名/下线证据（LogoliveryAI 注销、VoxCraft 504、tool67595+tool67455 改名）已足够让 50 条里的
  6 条进入「处置」而非「待写」状态。

## 十三、第 142 批补充（三通道全量复核，新增 9 条下线硬证据 + 4 条改名/改 URL）

- **基线**：工具 1177、原创池 1127（profiles 1123 + editorials 5，重叠 1）、四条件 1127 == `public/tools.xml` 1127
  == 线上 `taoai365.com/tools.xml` **1127**（`cmp` 逐字节一致），池内失败 0/0/0，待写 50（起始 HEAD `c9b24840`）。
  队列名单与 b140/b141 逐条一致（第 47 批）。
- **三通道**：①直连 50 条（200×19 / 403×2 / 404×3 / ERR×26，与 b141 无实质翻转）；
  ②代理 curl 重抓 27 条失败项，仅 `tool6840`、`tool150` 回 200，读正文后均不可写；
  ③渲染读取 11 条，取得本批全部新增证据。
- **新增下线硬证据 9 条**（属「处置」而非「待写」）：
  - `tool67418` GetDraft：首屏 **"GetDraft has ceased operations"**，数据冻结 2026-08-31，导出至 2026-12-31。
  - `6pen-art`：官网公告「是时候说再见了」，点数迁移 **6pen.pro** → 原站关停，需改 URL 或下线。
  - `tool14278` MidReal：公开信确认已 **sunset**，团队转向 Macaron。
  - `photonaiclub-com` / `photonaiclub-com-2`：42205 `Failed to resolve domain 'www.photonaiclub.com'`。
  - `xanswer-com`：42205 `EAI_AGAIN`；`tool2676`(175.fun)、`etna-7volcanoes-com`：42203 无解析。
  - `tool66554` 造次：42206 `Unexpected empty file`；`humva-ai`：**ParkLogic 停放页**。
- **新增改名/改 URL 4 条**：`tool6840` 360智绘 → 站点已更名 **360AI办公**（SPA 外壳，12 行提示语）；
  `tool150` usegalileo.ai → **Stitch**（Google）；`duiyou-ai` designkit.cn → **美图设计室**；
  `moyin-com` 魔撰写作 → 站点实为 **魔音工坊**（配音，非写作）；另 `hotshot-co`、`tool216` 域名易主。
- **方法论（第 23 条）**：直连失败的 26 个域名里，代理 curl 只救回 2 个且都是「已改名产品的空壳」——
  **证书过期（SEC_E_CERT_EXPIRED）与 DOMAIN 无解析都已能可靠区分「客户端问题」与「站点已死」**：
  前者是站点自身证书过期（`voxcraft.ai`），后者由渲染服务的 42203/42205 独立网络确认，
  无需再重复三轮抓取。后续批次遇到这两类可直接判死，把预算留给「200 但正文 <200 字」的 SPA 反例。
- **结论（第 71 次）**：可写池 0，索引面上限 1127（95.8%），b77–b142 共 66 轮零翻转。
  待授权不变：① 教程页 56 条补正文（+56 → 1183，唯一成规模面）；② 50 条清理（本批新增 9 下线 + 4 改名）→ ≈1131。

## 十四、第 143 批补充（三通道复核，新增 6 条判死证据 + 1 条「改名即可写」）

- **基线**：工具 1177、原创池 1127（profiles 1123 + editorials 5，重叠 1）、四条件 1127 == `public/tools.xml` 1127
  == 线上 `taoai365.com/tools.xml` **1127**（200 / 321508 B，与本地同尺寸），池内失败 0/0/0，待写 50
  （起始 HEAD `2030f5de`，干净）。队列名单与 b140–b142 逐条一致（第 48 批）。
- **三通道**：①直连 50 条（200×19 / 403×2 / 404×2 / ERR×27，与 b142 无实质翻转，仅 `tool148` 404→超时）；
  ②代理 curl 复核 15 条（先以 `proxy_test=200`、`direct=200` 证明网络正常），除 flowgpt 403 CF、
  withpoly 87 B 空壳外全部 000，`telehire.ai` 为 schannel 握手失败；
  ③渲染读取 9 条，取得本批全部新增证据。
- **新增判死证据 6 条**：`miaohui-jixueai-com`（秒绘AI）域名已易主为「创大产控」；
  `miantuan-knowfuture-com-cn`、`tool7424`(130ai.com) `ERR_CONNECTION_REFUSED`；
  `pagentia-com` 证书域名不匹配；`writingpal-ai` 25s 超时；`tool1957`(ailogo.qq.com) 解析至 `0.0.0.1` 黑洞地址。
  `tool66554` 造次「Unexpected empty file」二次确认。
- **⚠ 唯一可解锁条目**：`moyin-com` 渲染出 62 KB 正文，`x.moyin.com` 301 → `www.moyin.com`，
  站点实为「**魔音工坊**」（短视频/有声书 AI 配音），而 DB 名称是「魔撰写作」。
  **素材是全批最充足的一条，但题材与名称分属两个产品**，沿用现名写配音内容正是 AdSense 判过的「内容主题错配」。
  授权把名称改为「魔音工坊」+ url 改为 `https://www.moyin.com/` 后，可立即产出 1 条 ≥700 字原创资料。
- **方法论（第 24 条）**：渲染失败必须按错误码分流——42203/42205 = 域名消失；
  42206+`ERR_CONNECTION_REFUSED` = 存活但拒连；42206+`ERR_CERT_COMMON_NAME_INVALID` = 证书与域名不匹配；
  40305+`non-public IP 0.0.0.1` = 域名被指向黑洞；403 CF 挑战页 = 存活但不可写（不可判死）。
  五类都无需再跑三轮抓取。
- **结论（第 72 次）**：可写池 0，索引面上限 1127（95.8%），b77–b143 共 67 轮零翻转。
  待授权：① 教程页 56 条补正文（+56 → 1183，仍是唯一成规模面）；② 50 条清理（本批再增 6 条判死）→ ≈1125 上限不变，
  真正的增量只能来自 ①。

## 十五、第 144 批补充（三通道全量重跑，新增 6 条域名判死 + 2 条定性升级）

- **基线**：工具 1177、原创池 1127（profiles 1123 + editorials 5，重叠 1）、四条件 1127 == `public/tools.xml` 1127
  == 线上 1127（200 / 321508 B，与本地同尺寸），池内失败 0/0/0，待写 50（起始 HEAD `2b34f770`，干净、HEAD==origin/main）。
  队列名单与 b140–b143 逐条一致（第 49 批）。
- **三通道**：①直连强制重抓 38 条（成功 8，逐条定性后全部作废，含 `tool1333` 域名已易主为博彩站）；
  ②代理 curl 28 个 URL（先证 `proxy_test=200`，200×3 全是 JS 跳转壳，403×2 为 CF 挑战，404×2，其余 000）；
  ③渲染读取 12 个 URL，本批全部新增证据均来自此通道。
- **新增域名判死硬证据 6 条**：`tool9412`(maopaoya.com) 42203、`tool33149`(ibihun.com) 42203、
  `tool67371`(aimianshibang.com) 42205、`tool13251`(chatwiz.cn) 42205、`tool1890`(neeva.com) 域名出售停放为
  HeadlineLogic 新闻站、`yanqueai-com` 404 站点撤除。
- **定性升级 2 条**：`tool1333`（创作王，aiapp.cc）原记「企业官网」，现返回博彩站「球友会」，**须提升到清理优先级第一档**
  （与 `tool14961` 的 casino 站并列）；`flow-studio` 的 `/flow-studio` 产品页已撤除，301 回落 `flowgpt.com` 首页且全文无
  “Studio” 字样，由「视频工具待写」改判为「名实不符，需改 URL 或下线」。
- **错误码细化 2 条**：`tool11840` 42206 `ERR_CONNECTION_CLOSED`、`tool67775` 42206 `ERR_CERT_AUTHORITY_INVALID`
  （印证方法论第 24 条的五类分流，均无需再跑三轮）。
- **结论（第 73 次）**：可写池 0，索引面上限 1127（95.8%），b77–b144 共 68 轮零翻转。
  50 条中已有约 40 条取得下线/易主硬证据，余者为 CF 拦截或 SPA 空壳（不可写）。
  待授权项未变：① 教程页 56 条补正文（+56 → 1183）；② 50 条清理（→ ≈1131，覆盖率 ≈99.6%）。

## 十六、第 145 批补充（新增 9 条判死/清算/易主，待授权项第二次收敛）

- **基线**：工具 1177、原创池 1127（profiles 1123 + editorials 5，重叠 1）、四条件 1127 == `public/tools.xml` 1127
  == 线上 1127（200 / 321508 B 同字节），池内失败 0/0/0，待写 50（起始 HEAD `fa93705c`，干净、HEAD==origin/main）。
  队列与 b140–b144 逐条一致（第 50 批）。
- **三通道**：①直连 `--force` 12 条 → 成功 1（`hotshot-co` 已易主为数码评测站），余 10 条 `fetch failed`、1 条 403；
  ②代理 curl 10 URL（先证 `proxy_test=200`）→ `humva.ai` 200 但仅 24 字符跳转壳、`phind.com` 403 CF、其余 8 条 000；
  ③渲染读取 14 URL，**本批全部新证据均来自此通道**。
- **新增域名无解析（42203/42205）6 条**：`telehire-ai`、`etna-7volcanoes-com`、`tool2676`(175.fun)、
  `photonaiclub-com`、`photonaiclub-com-2`、`xanswer-com`。
- **新增易主 / 清算 4 条**：`tool3006`(LogoliveryAI) 官网公告「officially liquidated」；
  `tool216`(zyro.com) 已并入 Hostinger；`tool701`(withpoly.com) 实为「Poly 文件浏览器」，`/browse/textures` 已不存在；
  `tool58825`(dinq.io) 变为越南语博彩站 KeoNhaCai。
- **`voxcraft-ai` 仅判「不可写」不判死**：渲染返回 504 Gateway Time-out，属站点自身故障，需后续复访。
  `phind-com`（含 `/about`、`/blog`）三 URL 全为 CF 挑战页，同样只判不可写。
- **外链风险汇总（清理第一档，指向博彩站）**：`tool1333`(aiapp.cc)、`tool14961`(fryderyk.ai redirect)、
  `tool58825`(dinq.io)。三条应立即下线，不建议等待内容补齐。
- **待授权改名 2 条**：`moyin-com`（现名「魔撰写作」，实为「魔音工坊」，素材 75 KB，改名+改 url 后即可产出 1 条）；
  `tool6840`（现名「360智绘」，产品已并入「360AI办公」`bangong.360.cn`）。
- **结论（第 74 次）**：可写池 0，索引面上限 1127（95.8%），b77–b145 共 69 轮零翻转。
  50 条中约 46 条已有下线/易主/名实不符硬证据，剩余 4 条为 CF 拦截或 SPA 空壳。
  **建议把本自动化改为以下二者之一**：① 转做教程页 56 条补正文（唯一还有成规模增量 +56 → 1183）；
  ② 转为「50 条清理 + 死链巡检」任务（→ 约 1131，覆盖率 99.6%）。
  若仍按「15–20 条工具页/批」口径运行，第 146 批必然仍为 0。

---

## 十七、第 146 批：两条高流量页存在主题错配（已修复）

**背景**：本批把复核重点从「50 条待写」转向「已在原创池内、但正文不是编辑部撰写」的条目，
发现索引面里有 4 条页面靠历史正文进索引（`deepseek`、`chatgpt`、`doubao`、`qwen`），其中两条正文写的是**别的产品**：

| slug | 页面应讲 | 原正文实际在讲 | 判定 |
|---|---|---|---|
| `chatgpt` | ChatGPT | 「AI Short」提示词管理与共享平台 | 主题完全错配 |
| `qwen` | 通义千问 | 「AgentMore」智谱清言智能体协作平台 | 主题完全错配 |

两条都能通过 `isToolIndexable` 的四条件——因为错配正文里顺带出现了「ChatGPT」「通义千问」字样，
长度也够 600 字。这说明**四条件只能拦住「稀薄」与「完全不提自己」，拦不住「拿别人的正文顶替」**。

**处置**：按官网/官方文档重写 `deepseek`（1698 字）、`chatgpt`（1356 字）、`qwen`（1350 字）三条，
`apply-tool-profiles.mjs --apply` 已用新正文整段覆盖错配文本。`doubao` 因 `www.doubao.com/chat/`
被区域限制拦截、取不到该产品本身资料，本批未动，其现有「豆包大模型」文本主题一致，暂留。

**现状**：索引面 1127 条中，非 `tool_profiles.json` 来源的只剩 `doubao` 1 条。

**给后续批次的建议**：
1. 若继续做工具页，优先按「页面主题是否与正文一致」抽查，而不是只看字数与是否含自身名。
2. 50 条待写的第 75 轮复核仍为 0：`6pen.art` 已改为「致谢与新篇章」告别页、`hotshot.co` 域名改为数码评测博客，
   加上此前 40 余条下线/易主证据，该池实质已耗尽。
3. 成规模增量仍只有教程页 56 条（+56 → 1183），前置条件是统一 8 条「实测/亲测」标题口径。

## 十八、第 147 批：索引面最后一条采集正文已替换，并发现 24 条 noindex 页仍挂着采集内容

**背景**：本批没有继续在 50 条待写池上耗预算（第 76 轮，仍 0 条可写），改为对全库做一次采集残留扫描，
用 `ai-bot.cn` 与 `wp-content/uploads` 两个特征串检索 `detailed_content`。

**扫描结果：25 条命中。**

| 范围 | 条数 | 说明 |
|---|---|---|
| 待写队列（均 noindex） | 24 | 不进索引面，但页面对外仍可见 |
| 索引面内 | **1**（`doubao`） | 高流量页，正文整段来自 ai-bot.cn |

`doubao` 的问题比「字数够、也提到自己」更严重：正文里有 3 个 `ai-bot.cn` 站内链接、3 张
`https://ai-bot.cn/wp-content/uploads/...` 外链图（对方 CDN 热链）、以及 `utm_source=ai-bot.cn` 推广参数。
这正是 AdSense「正文采集自第三方」的典型特征，而 `isToolIndexable` 的四条件**一条都拦不住**——
与第十七节「拿别家正文顶替」属同一类漏洞：四条件只能验证「体量与自指」，验证不了「来源」。

**处置**：按官方来源重写 `doubao`（1813 字，四节均含工具名），`--apply` 整段覆盖，索引面内采集残留清零（1 → 0）。
豆包网页端三条通道均被区域限制拦截，故助手端只写官方标题可证的事实，能力描述全部落在火山方舟文档范围，未编造端内功能。

**待决策项（新增一条，优先级仅次于清理）：**

1. **教程页 56 条**：全部 145–316 字，`tutorials.xml` 收录 0 条；其中 8 条标题写「实测/亲测」但无实测记录，
   属 SOP「不虚构」红线，改稿须先把角度换成「对比 / 选型 / 上手路径」。这是唯一还能成规模（+56）的面。
2. **24 条 noindex 页的采集正文**：不进索引面，但对外可见且带对方外链图。建议随 50 条清理一并置空或删除，
   不要单独改写成新正文（其中 22 条站点已下线或易主，写了也是死链页）。
3. **`moyin-com` 改名**（第 4 次提出）：素材 75 KB 充足，但站点是「魔音工坊」，现名「魔撰写作」，改名 + 改 url 后即可产出。

## 十九、第 148 批：三条错链已修，另有 198 条「句子式名称」待决策

**一、`moyin-com` 的处置结论修正（撤销第十七节第 3 条的「改名即可产出」建议）**

`x.moyin.com` 实测 title 为「魔音工坊--达人热推的短视频/有声书AI配音平台」，而全库**已有** `www.moyin.com`
的「魔音工坊」条目。因此 `moyin-com` 不是「改名即可写」，而是**重复项**：若按其真实主题补正文，
会与既有条目构成跨页重复（违反 SOP 第二节）。处置应归入清理/合并，不再列为「改名可写」。

**二、三条错误 URL 已修正（索引面内，已验证）**

| slug | 原 url | 新 url | 依据 |
|---|---|---|---|
| `tool26420` | `ima-app.image.myqcloud.com/win_channel/ima.copilot_win_x64_…_3835.exe` | `https://ima.qq.com/` | 原值是安装包直链；新址 200，title「ima - 腾讯AI知识管家」，与正文/`sources[]` 一致 |
| `tool3433` | `kebuxi.datasink.sensorsdata.cn/r/dF` | `https://fabrie.com/` | 原值是神策埋点短链；新址 200，title「Fabrie - Online collaboration platform for designers」 |
| `tool9548` | `deepgram.partnerlinks.io/ai-bot` | `https://deepgram.com/` | 原值是带 `ai-bot` 后缀的联盟跳转域（疑搬运时带入）；新址 200，与 `sources[]` 一致 |

**方法**：按 url 形态对 1177 条做正则扫描（`.exe/.dmg/.apk/msi/zip`、`/r/xxxx` 埋点短链、`partnerlinks`、`go.link`、
`t.cn`、`bit.ly`、`#/` 类前端路由），共命中 46 条，逐条读正文与 `sources[]` 后只剩这 3 条属「指向错误目的地」。
其余命中项（登录页、`paluai.com` 分发子域、`#/` 前端路由）经核为可用，不改。

**三、核销一条误报**：`muse-meta` 的 url 是 `muse.ai`、`sources[]` 是 `ai.meta.com/muse/`，看似硬伤，
实测两者是同一产品（`muse.ai` title「Muse — Your Personal AI Agent」），**url 正确，不必再查**。

**四、待决策（新增，优先级高于继续跑待写池）：198 条句子式名称**

`isToolIndexable` 只校验「名称 ≤30 字、无脏字符」，不校验「名称是不是产品名」。索引面内当前：

- 含「推出的 / 一款 / 的AI / 免费…的」等描述性句式：**198 条**
- 以「工具 / 平台 / 系统」结尾且长度 ≥9：**196 条**（与上组高度重叠）

样本：`lumalabs-ai`=「Luma AI推出的AI视频生成工具」、`tool7012`=「高效的AI PPT生成工具」、
`tool12586`=「免费的AI视频生成和图像创作平台」。占比约 17.6%，多页共用同一句式，正是
「scaled content」判定会看的模式特征；四条件拦不住，因为正文当初就是按这个长名写的。

**建议做法**：50 条/批，把 `name` 改为真实产品名 + 替换正文首段「「<长名>」指的是…」句式，不动 slug/url，
改后用 `apply-tool-profiles` 试算复核「正文含新名」与字数。此项不增加索引条数，只降低模板化观感。

## 二十、第 149 批：6 条「改名可写」全部证伪，工具页增量路径已闭合

**一、改名解锁这条路走不通（新增硬证据）**

b141/b143 曾留下 6 个「改名 + 改 url 后即可写」的候选。逐条比对库内既有条目后发现，**每一条都已存在对应条目**，
改名只会造出跨页重复（违反 SOP「不套模板」与第二节门槛），应归入清理/合并而非补写：

| 待写条目（现名） | 站点实际产品 | 库内已存在 | 处置 |
|---|---|---|---|
| `seelesai-go-link` | Seele（`seeles.ai`） | `tool14989` SeeleAgent | 合并/移除 |
| `tool6840` 360智绘 | 360AI办公（`bangong.360.cn`） | `bangong-360-cn` | 合并/移除 |
| `duiyou-ai` 堆友AI | 美图设计室（`designkit.cn`） | `xmyeditor-com` 美图设计室 | 合并/移除 |
| `tool67455` | 稿易（`gaoyiai.com`） | `tool36409` 稿易AI论文 | 合并/移除 |
| `tool67595` | 66AI论文（`66paper.cn`） | `tool14679` 66AI论文 | 合并/移除 |
| `moyin-com` 魔撰写作 | 魔音工坊（`www.moyin.com`） | `tool1924` 魔音工坊 | 合并/移除 |

结论：50 条待写池里已**不存在**可写出合规原创资料的条目。原站取材、渲染读取、改名解锁三条假设全部关闭。

**二、索引面主题一致性全量体检（新方法，可复算）**

对 1127 条 profiles 页面，统计自身名出现次数 vs 其他库内工具名的最高出现次数，
标记「他名 ≥ max(3, 自身名×2) 且自身名 ≤3」。结果仅 3 条，且读后均为描述性名称（正文讲的是同品牌词
LongCat / Gemini）而非错配：`tool62159`、`tool12491`、`tool21562`。→ b146 那类「整段正文属于别家产品」
的错配在索引面已清零，这 3 条只需改名，不需重写正文。

**三、教程页首次产出：3 条补原创正文（`tutorials.xml` 0 → 3）**

| slug | 字数 | 官方来源 |
|---|---|---|
| `openclaw-local-setup-5min` | 1433 | `docs.openclaw.ai/install` |
| `openclaw-feishu-config` | 1175 | `docs.openclaw.ai/channels/feishu/setup` |
| `microsoft-365-copilot-create` | 894 | `learn.microsoft.com/.../microsoft-365-copilot-overview` |

同步把这 3 条的原 `url` 从 CSDN / QQ 新闻改为官方文档地址。未写的 53 条原因：
标题含「实测/亲测」12 条（红线）；模型版本横评类官方文档不可考 30 余条；
`docs.cursor.com` 三个路径返回同一 SPA 空壳（5525 字、标题相同），`docs.midjourney.com` 直连与代理均 403。

**四、新口径建议**：工具页批产模式（15–20 条/批）已无标的物，建议改为
「教程页按官方文档可取证性筛选后补正文（约 20 条）」+「索引面体检」，工具页侧只做 50 条清理。

## 二十一、第 150 批：工具页第 79 轮仍为 0，教程页再补 4 条（3 → 7）

**一、50 条待写池复核（b140–b150 第 74 轮零翻转）**

队列 24 条直连快照：200×8 / 403×1（Phind CF 挑战页）/ ERR×15。8 条 200 逐条定性后
全部作废——通用名 1（`ai-bot`「AI工具集」）、名实不符 1（`duiyou-ai` → 美图设计室）、
重复条目 2（`moyin-com` ↔ `tool1924`、`tool6840` ↔ `bangong-360-cn`）、
域名易主 1（`hotshot-co`）、博彩站 1（`tool1333`）、URL 失效 1（`yanqueai-com`）、
SPA 空壳 1（`seelesai-go-link`）。未再跑代理与渲染——22 条已有硬证据，余 2 条为 CF 与区域限制。

结论不变：50 条只能清理、不能补写。本批工具页新增 0 条。

**二、教程页补 4 条（`tutorials.xml` 3 → 7）**

| slug | 字数 | 官方来源 |
|---|---|---|
| `deepseek-v4-api-cost-guide` | 1670 | `api-docs.deepseek.com/quick_start/pricing`、`/guides/thinking_mode` |
| `kimi-k26-deep-review-2026` | 1620 | `platform.kimi.com/docs/guide/kimi-k2-6-quickstart`、`/docs/models` |
| `openclaw-api-model-selection` | 2005 | `docs.openclaw.ai/providers/models`、`/concepts/model-providers/custom-providers` |
| `ai-agent-im-integration-2026` | 1465 | `docs.openclaw.ai/channels/wecom`、`/channels/feishu`、`/channels/slack/setup` |

四条同步把 `url` 换成官方地址。标题做了三处必要修正：去「实测」、去未证实的价格表述
（「1元百万token」）、去「钉钉」（OpenClaw 官方无该通道，官方通道为飞书 / 企微 / Slack /
Telegram / Discord / Teams 等）。

**三、两条可复用的取材路径（新）**

1. **文档站的 Markdown 直出**：`docs.openclaw.ai/<path>.md` 与 `llms.txt` 索引、
   `platform.kimi.com/docs/<path>.md` 都直接返回干净 Markdown，正文密度远高于 HTML 页面。
   后续教程优先试这种形态，能省掉正文抽取与噪声过滤。
2. **`api-docs.deepseek.com` 的 Models & Pricing 页是少数把模型规格、上下文、并发、
   峰谷时段、缓存计价全写在一页里的官方定价页**，适合做「成本结构」类内容的事实底稿；
   但按 SOP 只写机制，不写具体数字。

**四、仍然不可用的来源（记录以免重复尝试）**

`www.volcengine.com/docs/*` 为 SPA 导航壳（1.2 MB / 正文 2040 字），Seedance 系列无法取证；
`docs.midjourney.com` 经渲染读取返回未展开的 Zendesk 模板（`<%= article.title %>`）；
`www.office-ai.cn/static/introductions/*` 为 325 B 跳转壳。

**五、教程余量估计**：56 条已写 7 条，剩余 49 条中官方文档可取证约 10–15 条
（OpenClaw 其它通道、DeepSeek/Kimi 文档章节、Microsoft Learn），其余为横评/实测/心得类，
缺官方事实支撑，需换角度或下架。

## 二十二、第 151 批：工具页第 80 轮仍为 0，教程页补 8 条（7 → 15）

**一、50 条待写池复核（第 80 轮零翻转）**

`content-queue --top 24 --save` 与 b140–b150 逐字节一致（第 55 批零 diff）。直连 `--force`
24 条：200×8 / 403×1（Phind CF 挑战页）/ ERR×15。8 条 200 逐条定性全部作废，原因与前几批
完全重合：通用名（`ai-bot`）、名实不符（`duiyou-ai` → 美图设计室、`tool6840` → 360AI办公）、
重复条目（`moyin-com` ↔ `tool1924`）、域名易主（`hotshot-co` → 数码评测站）、
博彩站（`tool1333` → qy球友会）、SPA 空壳（`yanqueai-com`、`ask-xiaoyuzhoufm-com`）、
描述性名称（`seelesai-go-link`）。未再跑代理与渲染——22 条已有硬证据。

**二、教程页补 8 条（`tutorials.xml` 7 → 15），全部为官方文档改写**

| slug | 字数 | 官方来源 |
|---|---|---|
| `hands-on-cursor-10min` | 917 | `cursor.com/docs/get-started/quickstart`、`/agent/overview` |
| `cursor-agent-mode-deep-dive` | 793 | `cursor.com/docs/agent/overview`、`/agent/agents-window` |
| `claude-code-vs-cursor-vs-codex` | 1276 | `docs.claude.com/.../claude-code/overview`、`cursor.com/docs/cli/overview`、`github.com/openai/codex` |
| `ai-prompt-engineering-master` | 923 | `cursor.com/docs/agent/prompting`、`/rules`、Claude Code overview |
| `clawdbot-to-openclaw-upgrade` | 1197 | `docs.openclaw.ai/cli/migrate`、`/install/migrating` |
| `vibe-coding-complete-flow-guide` | 949 | `cursor.com/docs/cloud-agent/setup`、`/cloud-agent/best-practices` |
| `midjourney-starter-guide` | 884 | `docs.midjourney.com/.../32023408776205-Prompt-Basics` |
| `midjourney-usage-detailed` | 952 | `docs.midjourney.com/.../32859204029709-Parameter-List` |

八条同步把 `url` 从 CSDN / 腾讯新闻 / 111cn 换成官方文档地址，`thumbnail` 改为对应官网 favicon。
四条对照组标题重写：`clawdbot-to-openclaw-upgrade` 由「Clawdbot 无痛升级」改为 `openclaw migrate`
的预演与换机流程、`vibe-coding-complete-flow-guide` 由「全流程指南」改为 Cloud Agent 环境配置。
`midjourney-*` 保留原名，但正文改为官方提示词与参数文档的整理。

**三、纠正 b150 的一条错误结论（方法论第 30 条）**

b150 记录「`docs.midjourney.com` 经渲染读取返回未展开的 Zendesk 模板」，据此判定该来源不可用，
本轮证伪：带 `-H "x-no-cache: true"` 与 `-H "x-return-format: markdown"` 请求
`r.jina.ai/https://docs.midjourney.com/hc/en-us/articles/<id>`，返回的是完整渲染后的文章正文
（19–23 KB），标题、小节、参数表都在。**缺 `x-no-cache` 时服务会命中上一次失败渲染的缓存**，
这才是拿到模板占位符的原因。`docs.midjourney.com` 由此恢复为可用官方来源，6 条 Midjourney
教程全部可写，是教程余量里最大的一块。

**四、新可用来源（方法论第 29 条）**

Cursor 文档已迁至 `cursor.com/docs/*`，**加 `.md` 后缀直接返回干净 Markdown**
（`get-started/quickstart.md`、`agent/overview.md`、`cloud-agent/setup.md` 等），
配合 `cursor.com/llms.txt` 可枚举全部路径；而旧的 `docs.cursor.com` 与 `docs.cursor.com/llms.txt`
均为 585 KB 的 Next.js 空壳，JSON 里没有正文，不要再从旧域取材料。
`docs.claude.com/en/docs/claude-code/*.md` 只在部分页面返回真 Markdown（overview、quickstart、
common-workflows 等），提示词工程那几页仍返回 HTML，需按 HTML 处理。

**五、口径（第 80 次重申）**

工具页 1127/1177 = 95.8%，待写池 50 条已无补写可能（约 46 条有下线/易主硬证据）。
提示词里的「1210 / 35 / 1175」相对实况偏差 1.03× / 32× / 23.5×，目标不改则后续批次工具页仍为 0。
本批仍建议：① 50 条清理（合并 19 + 下线约 30）；② 教程按官方可取证性续写——Midjourney 6 条
与 Cursor 系列是当前最确定的一块。

## 二十三、第 153 批：50 条待写池逐条定性完成，工具页路径正式判死（第 77 轮 0 条）

**一、方法变了，结论没变**

前 76 轮多按「队列前 24 条」抓取，样本有限。本批改为**一次性探测全部 50 条**
（8 并发 / 15s 超时），对 200 的逐条核对落地页标题，对证书异常、403、超时的补跑
代理 curl 与渲染读取，最终给 50 条各自留下证据（见 `_content_batch_2026-11-06_b153.md` 第二节）。

分布：通用名/描述性名/关键词堆叠名 12、域名消失 11、停服或产品并入 8、
名实不符或已易主 8、证书或连接故障 8、SPA/登录/注册壳 5、博彩外链 2。

**二、这是「写不了」，不是「还没写」**

过去几轮的表述是「素材偏薄、命中率低」，容易让人以为继续投入还能挖出来。
本批的证据支持更强的判断：50 条里**没有一条**能在不虚构的前提下写出 ≥700 字原创资料。
另需注意，工具页的判定门槛是「名称干净 + ≥600 字 + 含自身名」，其中 12 条连名称这一关都过不了
（`AI工具集` 这类通用名、`最轻量级的全领域AI面试官` 这类句子式名、`论文降aigc-…` 这类堆词名）。

**三、两条必须立即处理的下线项**

`tool1333`（创作王）落地 `aiapp.cc`，标题为「qy球友会」；`tool14961`（Redirecting...）落地
DegenCity 赌场站。两条都是博彩外链，对 AdSense 审核是明确风险，建议先下线，不等整批清理。

**四、本批产出转向教程页（25 → 34）**

9 条全部来自官方文档：OpenClaw 的飞书访问控制、Matrix、Teams、微信插件、WhatsApp、
security CLI、memory CLI，以及 Cursor 的 Bugbot、CLI。其中飞书那条是重写——
原 279 字且 `url` 指向第三方镜像 `clawd.org.cn`（不在允许来源内），已改为官方文档口径。

**五、口径（第 81 次重申）**

工具页 1127/1177 = 95.8%；待写 50；可索引页面合计 1127 + 34 教程 + 15 快讯 = 1176。
提示词目标「工具页 15–20 条」在实况下不可达，建议改为「按官方可取证素材量产出，如实上报」，
否则后续批次仍会以 0 结束。

---

## 第 166 批（2026-11-10）：工具页第 90 轮零翻转，教程侧新面已开

本批对 50 条待写工具页做了两轮探测：50 条全量直连（6 并发/18s）+ 42 条失败项的官方子页穷举
（home/about/en/pricing/docs/help/faq，7 个路径 × 2 个 host 变体）。结果与第 89 轮完全一致：
19 个 200 响应逐条开箱后全部作废（名称不符 6 条、纯壳/SPA 5 条、博彩 2 条、Cloudflare 2 条、
停服公告 1 条、登录页 1 条、通用名 1 条、已被收购迁移 2 条），唯一有字节的 `tool701`
已跳到 `poly.app`（另一个产品「Poly 云文件浏览器」）。

**结论不变且更强**：50 条待写工具页已连续 90 轮零翻转，建议直接下线，不再逐轮探测。

**本批产出转向教程页（273 → 293，可索引 233 → 253）**，20 条全部来自官方文档：
- DeepSeek 官方文档 15 条（Anthropic 端点模型名映射与静默忽略字段、思考档位六写法折四档、
  reasoning_content 回传规则、strict 模式 Schema 子集、传图三方式与四条体积线、图片 token 上限、
  Files API 过期与配额、搜索运算符与两个质量信号、QPS 与成功计费、Responses 事件族、
  不支持参数与固定值、并发与 user_id 隔离、七个状态码、token 换算、两个 beta 补全接口）
- 智谱官方文档 5 条（Python SDK 两个包名、Java SDK 坐标与 Java 8 下限、用户权益等级与积分、
  实名认证四种审核时长、GLM-Image 尺寸规则与文字渲染指标）

**新方法论 55**：`api-docs.deepseek.com` 是本站第二个高密度素材面——它的 guides 与 quick_start
共 20 余页，绝大多数页面的正文就是「边界/限制/不支持/固定值」型事实，天然难写成模板文，
且一次抓取成功率 13/13。此前只写过 3 条（pricing、kv_cache、json_mode），余量仍有
`guides/chat_prefix_completion` 之外的 news 若干与 `quick_start/agent_integrations/*`（7 条）。

**口径**：工具页 1127/1177 = 95.8%，待写 50；可索引页面合计 1127 + 253 教程 + 15 快讯 = 1395。

## 二十一、2026-11-18 人工授权执行记录

用户已授权并执行（HEAD `bbe2692c`）：

1. **博彩外链 3 条已下线**：`tool1333`（qy球友会）、`tool148`（BETWIN188）、`tool14961`（DegenCity Casino）。
2. **教程 40 篇已下架**：正文 <600 字的 40 条（145–284 字，来源为二手转载）从 `data/tutorials.json` 移除；均为 noindex，索引面无损。
3. **categories.json count 已按实际重算**（原滞后 30 条）。
4. **现状**：工具 1174（池 1127）｜ 教程 860（全部 ≥600 字）｜ tools.xml 1127 / tutorials.xml 860 / news.xml 15。
5. **剩余 47 条的清理清单已产出待人工确认**：见 `_tool_cleanup_review_2026-11-18.md`（合并 10 / 下线 35 / 暂缓 2）。
   该清单执行前，本文件的 ①② 待授权项按清单口径理解。

## 二十二、清理清单已执行（2026-11-18 19:54–20:05，HEAD 20bee447）

47 条清单全部落地：合并 10（301 已线上验证）+ 下线 35（线上 404）+ 暂缓 2（phind-com、ask-xiaoyuzhoufm-com 保留 noindex）。
工具 1174 → **1129**，索引覆盖率 ≈**99.8%**，可写池归零，本文 ①② 两项待授权至此**全部关闭**。

附带（自愈机制首次执行）：池内 578 条 toolNNNN 全部迁语义 slug 并同步 tool_profiles 键，_redirects 539 → 1126 条，
修复 18 条断链映射（12 条历史遗留）。全库 1129 条工具 slug 已全部语义化。

后续可做：`moyin-com` 现为魔音工坊（tool1924）的语义 slug，其 75 KB 官网素材可考虑并入现有正文增补（非新增页）。

## 二十三、第 200 批（2026-11-18 晚）：工具池已关闭，教程页首次开采插件体系层（860 → 880）

**一、工具页第 124 轮 0，且此后再无标的物**

清理清单执行后（HEAD `20bee447`），待写队列只剩 2 条，均为此前「暂缓」的 noindex 条目：

| slug | 实测（本批复核） | 判定 |
|---|---|---|
| `phind-com` | `www.phind.com` 403，title 为 Cloudflare 的「Just a moment...」，可见正文 50 字 | 挑战页，不可写 |
| `ask-xiaoyuzhoufm-com` | 200 但可见正文 23 字，纯 SPA 壳；名称「小宇宙推出的AI搜索产品」为描述式 | 名称硬约束排除 + 无素材 |

→ 工具页 1129 中 1127 已在池内（覆盖率 99.8%）。**任务模板里「工具页 15–20 条/批」的口径至此正式失效**，
可写池不是「变薄」而是「已空」，后续批次应直接跳过抓取与工具页撰写，把产能全部投向教程页。

**二、本批产出：教程页 20 条（860 → 880）**

素材首次系统开采 `docs.openclaw.ai/plugins/*`——这是 sitemap 里唯一完全未采过的大子树
（英文根路径 1487 条，未采 1328 条，其中 `plugins` 组 384 条、`gateway` 145 条、`tools` 106 条）。
40 个候选页用 `.md` 直取全部 200、正文 3.6k–74k，无一失败。

二十条主线（按素材页分组）：

- 加载管线三篇：入口越界 / world-writable / 归属不符三道门与内置包的就地 chmod 修复、被拒候选仍带 id；
  缓存代际（缺失也是事实、失败的原生 ESM 由 Node 留到进程结束）；
  激活规划四条收窄线与「all 推出空集就保持空」。
- provider 钩子四篇：清单 / 配置期 / 运行时三层与 `setup.providers[].envVars`、`providerAuthAliases`、`providerAuthChoices` 的分工；
  `normalizeModelId` 只派发一次而 `normalizeTransport` 有一条「未改动才试别家」的豁免；
  `catalog.order` 四档与 `discovery` 别名已于 2026.4.26 移除（注册它不发任何行）；
  `resolveUsageAuth` 的 token / `handled: true` / null 三态。
- 工具策略三篇：`block: true` 终结、`block: false` 等于不表态、每个 handler 看原始事件副本、首次审批冻结参数快照；
  `deviceId` 被转向即丢弃且缺失代表未证实；`resolve_exec_env` 的过滤名单（PATH 与 `LD_*` / 代理 / TLS 变量一律丢弃）。
- 依赖解析三篇：运行时绝不跑包管理器且两个安装根是状态不是缓存；`--preserve-symlinks` 导致嵌套依赖找不到、
  重装无效、诊断看 `gateway status` 与 Service file；`bundleRuntimeDependencies: false` 时补丁依赖必须点名否则打包停止。
- 审批与清单四篇：五道闸的分工（发现期 vs 每次调用）；title 80 / description 512 / timeout 120s→600s 上限；
  `scope` 纯展示且超界整段省略；`dangerousFlags` 的相对路径与通配。
- 其余三篇：SecretRef 的 capability owner 冷失败 vs route owner 保留上次可用值；
  清单管身份而 `activation` 块不替代 `register()`、注册表单向流；Slack 审批人三级名册与「换名单不撤回已发卡片」。

**三、新方法论 126：插件体系层是第十二层素材，写的是「扩展点契约」**

这一层不写功能也不写协议，写的是**哪句回答不需要加载代码、同一份返回里谁冻结谁、哪个别名已经不再发布**。
判据：一页里同时出现「一个已移除或已弃用的字段 + 一条只派发一次的限制 + 一个缺失即未证实的语义」，就能切 2–3 篇。
本批 3 页（`load-pipeline` / `provider-hooks` / `tool-policy`）切出 10 篇，与既有 207 篇 OpenClaw 教程词汇重合为 0。

**四、自检与提交**

1127 == `tools.xml` 1127（池内失败 0）；可索引教程 880 == `tutorials.xml` 880；20 个新 slug 全部在列；
14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（五轮修正后归零）；红线词 0、金额 0；标签闭合 20/20；字数 713–1107。
提交 `0062deef`，push 成功（`ba3bbfd9..0062deef`），HEAD==origin/main，工作区干净。
仅动 `data/tutorials.json`、`public/tutorials.xml`。

**五、下一批建议**

`plugins/*` 仍余 364 条未采（`sdk-*` 与 `codex-harness-*` 两组几乎未动），`gateway/config-*` 一组 30 余页也未采；
这两处都不缺长度，缺的是切分角度。

## 二十四、第 204 批（2026-11-20）：工具簿记口径变了，教程首次开采控制台与云工人预热层（940 → 960）

**一、基线变了，必须先说清楚**

本批起始 HEAD 为 `7d449221`，其中包含一次内容导入：`70557aa0` 同步 ai-bot.cn 新收录工具 164 条。
于是工具总数从 1129 变为 **1293**，而原创内容池仍是 **1127**（评测 5 + 原创资料 1127，两者有重叠）。
`tools.xml` 仍为 1127 —— 也就是说**索引覆盖率从 99.8% 降到 87.2%**，池外 166 条
（164 条新导入 + 2 条暂缓）全部 `noindex`。

核对结果：池外 166 条里，164 条的正文纯文本为 **0 字**（只有描述与标签，没有任何正文段落），
2 条为历史暂缓项（`phind-com` 935 字挑战页、`ask-xiaoyuzhoufm-com` 775 字 SPA 壳）。
名称为不干净的 0 条。**这不是索引面故障，是内容缺口**：新导入的 164 条按 SOP 第二节本就不该进索引
（采集描述不构成索引依据），要提升覆盖率只有写原创资料一条路，本轮按任务要求未投入。

**二、本批产出：教程页 20 条（940 → 960，tutorials.xml 940 → 960）**

素材首次系统开采四个此前零采的子树，全部 `.md` 直取、无需代理：
`web/control-ui/*`（8 篇）、`gateway/cloud-workers/*`（7 篇）、`tools/browser/*`（3 篇）、
`plugins/knowledge/{retrieval,stores-and-access}`（2 篇）。

二十条主线：上下文分解的四类分项与字符估算口径 / 协作草稿的四赫兹、十秒降级与三十秒到期 /
侧聊的六十一律取消与每人独立线程 / 会话链接与文件链接的识别边界 / JSON 树与原始视图的复制保真 /
断线变更队列的接纳范围与内存边界 / 控制台图片的三条取法与链接图标的披露代价 /
预热镜像的捕获点必须早于节点注册 / 三个保留键与固定住的例外 / 预备池的每仓库一个与全局四个 /
四十五分钟是操作预算不是租期、五种续租失败码 / 机器消失后的抄本、工具调用与工作区三笔账 /
停止云设备的 draining 与 reclaimed / 每会话换系统与尺寸的排序规则 / 轻量浏览器的合格边界与 AGPL /
页签清理的归属与重启后的两种命运 / 纯文本主模型的截图描述与回退 / 知识检索的查询契约与无分词 /
被取代记录的跟随与三个可能为空的字段 / 会话读写授权的两档与一个不存在的只写档。

**三、自检与提交**

独立复算：工具池 1127，池内四条件通过 1127 == `tools.xml` 1127（池内未通过 0）；
教程 960、≥600 字 960 == `tutorials.xml` 960；快讯 15 == `news.xml` 15；
可索引合计 **1127 + 960 + 15 = 2102**。14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（一次通过）；
红线词 0、金额 0；标签闭合 20/20；h2 3–7；字数 915–1261。
`categories.json` 的 count 按主分类（`categories[0]`）复算，15 个分类合计 1293 == 工具总数，无需重算。

**四、下一批建议**

`web/control-ui/*` 仍余 `settings`(99k)、`sessions-and-sidebar`(124k)、`panels`(35k)、`feature-reference`(49k)、
`asset-delivery`(14k)、`security-model` 后半（审批链接、头像与媒体路由）未切；
`gateway/cloud-workers/*` 余 `setup-and-bundle-installation`、`desktop`、`environment-file`、
`dispatching-a-session`、`per-project-default-profiles`、`verify-the-profile`、`security-model`；
`plugins/knowledge/*` 余 `records-and-ontology`、`scribes`、`maintenance`、`evidence`、`control-ui` 等 8 页；
`tools/browser/*` 余 `isolation`、`profiles`、`remote`、`existing-session`、`agent-tools`、`security`。
以上均为高密度未采素材，缺的是切分角度而非长度。

## 二十五、第 205 批（2026-11-21）：教程首次开采设置页与面板页，发现 meta description 模板含「实测」字样

**一、基线未变**

起始 HEAD `1c968a23`，工具 1293、原创池 1127（四条件 1127 == `tools.xml` 1127）、教程 960、快讯 15。
按任务口径未动工具页与 `news.json`。代理 `127.0.0.1:7897` 本轮不可用（返回 000），
`docs.openclaw.ai` 直连正常，37 个候选页 `.md` 直取 37/37 全部 200，属「代理通道缺失」而非「素材缺失」。

**二、本批产出：教程页 20 条（960 → 980，`tutorials.xml` 960 → 980）**

素材来自四棵此前未采的子树：`web/control-ui/sessions-and-sidebar`（6）、`web/control-ui/settings`（4）、
`web/control-ui/panels`（2）、`plugins/knowledge/{tools,scribes}`（3）、`gateway/cloud-workers`（3）、
`tools/browser/{existing-session,remote}`（2）。

二十条主线：侧边栏 300 条窗口与 4–5 秒随机刷新节流 / 归档的撤销窗口到通知消失才提交、嵌套会话两个选项 /
稍后处理的三种唤醒与「不停止运行」/ 新建会话标题预取的 1 秒—12 字符—1000 字符三个门槛 /
浏览器草稿 20 作用域—7 天—25 MiB 与隐身永不持久 / 移动会话的 draining 重试不重放回合 /
通道设置为何不自动保存（半截令牌会重启通道）/ 保存结果未知时暂停无关写入 / 外观偏好的三种作用域 /
四个会话来源开关两开两关 / 终端拖文件只粘路径从不回车 / 终端会话归连接还是归会话 /
知识库页面预算 12000 与 24000、只增不减 / 抄写员的八种状态与状态行 / 抄写员更新为何要发一个对话回合 /
云上两种运行时的职责分工 / devcontainer 只跑命令不起容器 / 云桌面无公网入口与票据单次 /
已登录浏览器的引用寿命 / 环回调试地址必须标 attachOnly。

**三、新方法论 60–61（已写入 SOP）**

设置页是第十七层素材，判据「一个与其他对象不同的保存时机 + 一条作用域归属 + 一个出厂值差异」；
面板与终端页的高产点在「PTY 归属」而非快捷键表，判据「一个所有权判定 + 一个超时或保留期 + 一类被明确拒绝的输入」。

**四、自检与提交**

独立复算：工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池外 166 条为 noindex）；
教程 980、≥600 字 980 == `tutorials.xml` 980；快讯 15 == `news.xml` 15；可索引合计 **2122**。
20 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（一次通过）；
红线词 0、金额 0；标签闭合 20/20；h2 均 ≥7；字数 724–1202。
`categories.json` 的 count 按主分类复算，15 类合计 1293 == 工具总数，无需重算。

**五、体检发现（新，需决策）**

线上工具页的 meta description 由 `app/tools/[slug]/page.tsx` 统一拼接，其中含
**「TaoAI 编辑实测推荐」**。这与本 SOP 第一节「不虚构」中禁止的「实测」表述直接冲突，
且作用于全部 1293 个工具页的检索摘要。本批未改动（会一次性改变全站摘要，且属代码而非内容变更），
建议单独一批处理：把该短语换成「TaoAI 编辑收录」或等价的非体验性表述，重建后抽查 2–3 页。

**六、下一批建议**

`web/control-ui/*` 余 `asset-delivery`(14k)、`development`(23k)、`feature-reference`(49k)；
`gateway/cloud-workers` 余 `troubleshooting`(31k)、`setup-and-bundle-installation`(16k)、
`security-model`(9k)、`dispatching-a-session`(7k)、`per-project-default-profiles`(3.6k)、`verify-the-profile`(3.5k)；
`plugins/knowledge` 余 `records-and-ontology`(12k)、`maintenance`(7.5k)、`evidence`(6k)、`control-ui`(6.8k)、
`local-history`(4.3k)、`tools` 的声明与回执两节；`tools/browser` 余 `profiles`、`agent-tools`、`security`、
`isolation`、`troubleshooting`、`login`。

## 二十六、第 206 批（2026-11-22）：教程首次开采 SDK 概览层与运行时层（980 → 1000）

**一、基线未变**

起始 HEAD `7c88717d`（含两条新闻 cron 提交），工具 1293、原创池 1127（四条件 1127 == `tools.xml` 1127）、
教程 980、快讯 13、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15574 条 `loc`、英文根路径 1471 条、未采 1242 条；
41 个候选页 `.md` 直取 41/41 全部 200，无需代理（代理本轮未使用）。

**二、本批产出：教程页 20 条（980 → 1000，`tutorials.xml` 980 → 1000）**

素材首次开采 `plugins/sdk-overview/*`（9 篇）与 `plugins/sdk-runtime/*`（8 篇）两棵子树，
另有 `gateway/cloud-workers/troubleshooting`、`plugins/knowledge/records-and-ontology` 各 1 篇、
`plugins/sdk-agent-harness/core-ownership` 未单独成篇（其事实并入 blind 与 profile 两篇的边界段）。

二十条主线：插件四个入口文件与两条禁止自引规则 / 命令收尾三去向与抄本留哪一条 /
widget 呈现器的唯一匹配与「失败是返回值」/ 存储 provider 永不覆盖与 512 字节键 /
云工人 destroy 要等物理拆除证明 / 决策 V1 边界返回 undefined 不凑概率 / 决策模型未配即关且无回退 /
目录清单 64 层与十万条抛错不截断 / SQLite 写准入准备可重入 / 请求者级 MCP 的五分钟窗口与无共享兜底 /
回执后工作的独立准入根与 close≠finish / 抄本读取器不建库不修表 /
OAuth 校验在刷新结算期拒绝会锁死代际 / 原生子代理 requestId 是身份 / blind 的四个删项与 fork 拒绝 /
档案只减权限且指令注册时快照 / 人员访问策略四种结果 / 模型目录 pending 不等于可用 /
worker 掉线续跑一次不重放工具 / 知识记录身份来自 id 且重复 id 可列不可查。

**三、新方法论 62–63（已写入 SOP）**

`sdk-overview` 与 `sdk-runtime` 为第十八层素材，写「面与面之间的所有权」，判据「一个准入判定 + 一处不可回退动作 +
一种必须由调用方保留的句柄或令牌」；「失败语义」是这层最值钱的切面，需把「重试是否安全」写成结论。

**四、自检与提交**

独立复算：工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池外 166 条为 noindex，
其中 164 条正文 0 字、2 条为历史暂缓）；教程 1000、≥600 字 1000 == `tutorials.xml` 1000；
快讯 13 == `news.xml` 13；可索引合计 **1127 + 1000 + 13 = 2140**。
20 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（一次通过）；
红线词 0、金额 0（初稿一处「美元成本」已改为「计价结果」）；标签闭合 20/20；h2 均 ≥4；字数 987–1596。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

`sdk-*` 仍未采尽：`sdk-overview` 余 0（已采完 9 页）、`sdk-runtime` 余 0（8 页已采完）、
`sdk-agent-harness` 余 8 页（core-ownership 已读未成篇，`sessions-and-results`、`attempt-runtime`、
`user-input-and-execution`、`selection-policy`、`runtime-config`、`registration`、`native-inventories` 未动）；
另有 `sdk-channel-inbound/outbound/ingress/gateway-ingress/testing/setup/subpaths` 7 页、
`plugins/manifest/*` 7 页、`plugins/hooks/*` 5 页、`tools/browser/*` 余 6 页、
`web/control-ui/{asset-delivery,development,feature-reference}` 3 页。
`plugins/reference/*` 188 条仍不建议整组开采（低密度卡片）。

## 二十七、第 207 批（2026-11-23）：教程首次开采清单能力/钩子/原生运行时层（1000 → 1021）

**一、基线**

起始 HEAD `1f52cc49`。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，池外 166 条为 noindex）、
教程 1000、快讯 14、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15576 条 `loc`，英文根路径 1473 条、未采 1234 条；
43 个候选页 `.md` 直取 43/43 全部 200，代理本轮返回 000（端口未起），属「代理通道缺失」而非「素材缺失」。

**二、本批产出：教程页 21 条（1000 → 1021，`tutorials.xml` 1000 → 1021）**

素材来自五棵此前未采或只采过邻页的子树：`plugins/sdk-subpaths`（3）、`plugins/sdk-channel-outbound`（4）、
`plugins/hooks/prompt-and-session`（5）、`plugins/sdk-agent-harness/*`（3）、`plugins/manifest/models`（2）、
`plugins/sdk-setup`（1）、`web/control-ui/feature-reference`（1）等。

二十一条主线：能力目录出口的冷发现约束（不得查鉴权库/起会话，异步捕获为必填）/
回环判定解析 IP 字面量而非前缀、只读密钥的 blocked 与 missing 不可合并 /
脱敏匹配器的偏移量指当前字符串、捕获决定遮哪一段 / 30 分钟租约 + 5 分钟扫描 = 35 分钟上界 /
isNew 只表示插入行、保留期剪掉后再插入仍报真 / 回执只证明平台接受、线程冲突时聚合省略 /
未派发标记只许派发边界所有者抛、失败不等于换路径重发 / 回退链空数组即禁用、非字符串数组被当空 /
系统上下文单项限四分之一、截断留前缀并加固定标记 / 工具授权阶段只能返回两类上下文、指纹不是令牌 /
被拦轮次只留替换文本、内部原因按敏感处理 / 连续性三态与命令行八种失效原因 /
核心准备尝试、运行方不得选 provider、会话所有者是显式字段 / 安全拒绝名单的四个保留条件 /
子代理观察最多 128 条、原生标识不是取消句柄 / 来源绑定注入撤销为单向、批量逐项重验 /
输出用量按单次响应报、重试共享运行总量 / 外部目录水合只填空、显式 false 亦权威 /
命令行后端按厂商费率估算、本地部署显式关闭外部价 / 单账户提升的空数组是契约标记而非「不搬」 /
工具活动按调用计数而非事件计数。

**三、新方法论 64–65（已写入 SOP）**

- 64：`plugins/manifest/*` 与 `plugins/sdk-setup` 属「清单契约层」，写的是**省略与显式之间谁更严**：
  `activation.onStartup` 省略不再隐式启动、`singleAccountKeysToMove` 空数组才是退出旧式搬迁、
  `modelsDev` 只填 undefined 且显式 `false` 亦权威。判据：一页里同时出现「一个省略即改变行为的字段 +
  一个空数组/空值的新含义 + 一处只在发布期生效的校验」，就能切 2–3 篇。
- 65：`plugins/sdk-channel-outbound` 的产能来自「同一件事有两个时间口径」与「证据分层」：
  租约 30 分钟但最坏 35 分钟回收、待处理托管不是送达回执、未派发标记只属于派发边界所有者。
  判据：一页里同时出现「两个数相加减才等于真实等待 + 一份回执能证明到哪一步 + 一个不许跨层使用的断言」，
  就能切 3 篇以上。

**四、自检与提交**

独立复算：工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127；教程 1021、≥600 字 1021 ==
`tutorials.xml` 1021；快讯 14 == `news.xml` 14；可索引合计 **1127 + 1021 + 14 = 2162**。
21 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（一次通过）；
红线词 0、金额 0；标签闭合 21/21；h2 均 ≥4；字数 893–1304。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。
提交 `f396db9b`，push 成功（`1f52cc49..f396db9b`），HEAD==origin/main。
线上复核：新页 200 且无 robots noindex，生产 `tutorials.xml` 1021 且含新 slug，`tools.xml` 1127。

**五、下一批建议**

`sdk-agent-harness` 余 `selection-policy`、`runtime-config`、`registration`、`native-inventories` 4 页；
`plugins/sdk-channel-{inbound,ingress,gateway-ingress,testing,subpaths}` 5 页；`plugins/manifest` 余
`capabilities`、`providers`、`package-json`、`setup-and-auth`、`surfaces` 5 页（`surfaces` 32k，含图标恢复与主题两节）；
`plugins/hooks/reference`(15k) 与 `plugins/hooks/{lifecycle,messages}` 仍有余量；
`gateway/cloud-workers/{setup-and-bundle-installation,security-model,dispatching-a-session}`、
`tools/browser/{profiles,agent-tools,troubleshooting}`、`web/control-ui/development` 亦未成篇。
`plugins/reference/*` 188 条继续整组跳过。

## 二十八、第 208 批（2026-11-24）：教程首次开采钩子体系与「执行者归属」层（1021 → 1043）

**一、基线**

起始 HEAD `5b6e2a2d`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1021、快讯 13、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15577 条 `loc`、英文根路径 1474 条、未采 1226 条；
30 个候选页 `.md` 直取 30/30 全部 200，正文 1.3k–37k。代理 `127.0.0.1:7897` 未起，
属「代理通道缺失」而非「素材缺失」，全部走 node 直连。

**二、本批产出：教程页 22 条（1021 → 1043，`tutorials.xml` 1021 → 1043）**

素材首次系统开采三棵此前零采的子树：`plugins/hooks/{reference,lifecycle,messages}`（8 篇）、
`plugins/sdk-agent-harness/{selection-policy,runtime-config,native-inventories,registration}`（7 篇）、
`gateway/{permission-modes,cloud-workers/security-model,secrets-plan-contract}` 与
`tools/browser/profiles`（7 篇）。`hooks/*` 与 `cloud-workers/security-model` 此前在 sitemap 里完全未采。

二十二条主线：harness 选择的四级顺序与「前缀永不投票」/ 认领后不换运行时重放与前置错误的 scope /
运行时策略写在 provider 或模型条目上、整块 agent 级写法被忽略 / 自托管执行器的 60 秒截止与不代起进程 /
原生就绪状态为何不落在行上（未定义即「现在没有观测」）/ MCP 目录不许为回答查询启动进程、joinCleanup 不算 dispose /
隔离补全的 host 与 harness 两种授权所有者、权限断言要贴在每次交接前 / 1 KiB schema 按引用转发与 2026-10-12 退役日 /
五类钩子执行契约 / 超时只停等待不停工作 / 三层超时覆盖与 matcher 四种无效写法 / 两秒排空预算全员共享 /
停止事件的五种不触发情形 / 资格白名单的反向默认值 / 安装钩子不是安全边界、block:false 等于不表态 /
cron 投影投快照而非增量 / 取消为假不是放行、两个投递钩子看到的输入不同 / 工人凭据只存哈希且靠围栏 /
审批绑定五要素（命令＋目录＋环境指纹＋终端设置）/ 谁执行谁负责：CLI 原生工具不受会话模式约束 /
密钥计划的三个顺序（16 MiB 上限、提供者先于目标、校验失败不落半份）/ 三个浏览器档案的差别其实是「谁来点允许」。

**三、新方法论 66–68（已写入 SOP）**

- 66：`plugins/hooks/*` 为第十九层素材，写「同一份代码在不同契约下的不同命运」；判据「一种执行契约 +
  一条超时或预算 + 一个反向默认值」。`hooks/reference` 一页切 6 篇。反向默认（省略即不受限）是独立高产点。
- 67：「执行者归属」为第二十层素材，权限模式、云工人安全模型、harness 选择三层同源；判据「一个执行者归属判定 +
  一条上限或绑定要素 + 一处失败关闭」。写法上把「谁执行谁负责」放第一句。
- 68：素材可达性——未采 1226 条，`plugins` 326 / `gateway` 131 / `providers` 100 / `tools` 100，
  高密度未采子树已在该条列出；`plugins/reference/*` 188 条继续整组跳过。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径）：工具 1293、原创池 1127、四条件通过 1127 ==
`tools.xml` 1127（池内未通过 0）；教程 1043、≥600 字 1043 == `tutorials.xml` 1043；
快讯 13 == `news.xml` 13（解读 ≥180 字 13/13）；可索引合计 **1127 + 1043 + 13 = 2183**。
22 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（两轮修正后归零，
修正点：`hooks/reference` 与 `hooks/messages` 两篇撞了「handler 可能已经开始工作」、`hooks/reference` 与
`hooks/timeout-precedence` 两篇撞了触发来源白名单的整句）；红线词 0、金额 0；标签闭合 22/22；
h2 均 4–6；字数 720–1051；正文全部含 OpenClaw 自身名。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。
提交 `0f8539a6`，push 成功（`5b6e2a2d..0f8539a6`）。

**五、下一批建议**

`plugins/sdk-channel-{inbound,ingress}`、`plugins/sdk-channel-plugins/*`（4）、`plugins/manifest/*` 余 5、
`plugins/codex-harness*`（约 12 页）、`plugins/voice-call/*`（5）、`plugins/knowledge/*` 余 4；
`gateway/sandboxing/*`（8）、`gateway/secrets/*`（4）、`gateway/doctor/*`（7）、`gateway/protocol/*` 余 5、
`gateway/troubleshooting/*`（6）；`tools/subagents/*`（7）、`tools/code-mode/*`（6）、`tools/acp-agents/*`（9）、
`concepts/active-memory/*`（10）。以上均为 `.md` 直取可用、且与既有 1043 篇无来源重叠的子树。

## 二十九、第 209 批（2026-11-25）：教程首次开采子代理回报面、代码模式客户机面、主动记忆与语音通话（1043 → 1063）

**一、基线**

起始 HEAD `2a093bdb`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1043、快讯 14、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15577 条 `loc`、英文根路径 1474 条、未采 1215 条；
29 个候选页 `.md` 直取 29/29 全部 200，正文 1.3k–32k。代理 `127.0.0.1:7897` 未起（curl exit 7），
属「代理通道缺失」而非「素材缺失」，全部走 node 直连。

**二、本批产出：教程页 20 条（1043 → 1063，`tutorials.xml` 1043 → 1063）**

素材首次系统开采四棵零采子树：`tools/subagents/*`（8 篇）、`tools/code-mode/*`（4 篇）、
`concepts/active-memory/*`（4 篇）、`plugins/voice-call/*`（4 篇）。其中 `subagents/{announce,operations}`
与 `code-mode/{tool-surface,output,executors}` 是此前完全未采的页面，`voice-call` 与 `active-memory` 整组首采。

二十条主线：状态取自运行时而非模型文本（ok 也可以是 no output）/ 四道截断 8,000–32,000–160,000–4,000 与
「指针不等于无损取回」/ 私有回执不自动发渠道且与六个选项互斥 / 并发 8 与准入 5 是两笔账、Swarm 另有一条通道 /
陈旧窗口取「2 小时」与「运行超时加宽限」的较长者、计数不等于执行者活着 / 三种停止的作用域与「不带运行 ID 不级联」/
隐藏子代理收尾会带走它起的进程，让出中与持久服务是例外 / 八个工具的硬拒绝清单与「最终白名单只能收窄」/
64 个挂起槽位与 wait 的五种失败、失效 ID 不是清白证明 / 客户机改名三条规则与不可覆盖的九个全局 /
桥接层拒收与输出层截断是相反的两件事 / Node 的 vm 不是安全边界且会话沙箱不搬代码单元 / 主动记忆只在持久会话跑 /
会话 ID 白名单会连私聊一起收窄 / 召回工具清单是上限不是授权 / 4,000 字符预算与样式默认映射 /
实时与流式两种音频模式互斥 / 挂断的四层计时与两秒宽限 / 同一通话只有一个咨询、busy 里 started 为假 /
清道夫 120 秒与通话上限 300 秒各管一段、来电白名单只是来电显示筛选。

**三、新方法论 69–71（已写入 SOP）**

- 69：子代理「回报面」（`tools/subagents/{announce,operations}`）为第二十一层素材，写的是**一次交付的账**：
  状态由谁判定、结果被哪几层裁剪、投递给谁、什么时候作废。判据「一个由运行时而非文本决定的状态 +
  一组分层上限 + 一条只能部分执行的动作」。
- 70：代码模式的「客户机面」（`tools/code-mode/{tool-surface,output,executors}`）写的是**宿主与客户机之间的契约**：
  哪些名字进得去、值怎么过桥、失败发生在哪一侧。判据「一份改名规则 + 两种相反的失败语义 + 一个不是边界的边界」。
- 71：`concepts/active-memory/*` 与 `plugins/voice-call/*` 的价值在**资格判定**而非功能清单：前者写「哪类会话有资格跑」，
  后者写「这通电话什么时候结束、同一时刻能跑几个咨询」。判据「一份资格矩阵 + 两个作用域不同的开关 + 一条按时间分段的上限」。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径）：工具 1293、原创池 1127、四条件通过 1127 ==
`tools.xml` 1127（池内未通过 0）；教程 1063、≥600 字 1063 == `tutorials.xml` 1063；
快讯 14 == `news.xml` 14；可索引合计 **1127 + 1063 + 14 = 2204**。
20 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（一次通过）；
红线词 0、金额 0；标签闭合 20/20；h2 5–6；字数 711–902；正文全部含自身主题名。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。
线上抽查（直连，代理本轮不可用）：`robots.txt` 200 且放行 GPTBot/ClaudeBot 并指向 `sitemap-index.xml`；
`/tutorials/openclaw-browser-profile-attach-consent` 200、自指 canonical、无 noindex。
提交 `654f655e`，push 成功（`2a093bdb..654f655e`）。

**五、下一批建议**

`tools/subagents/{announce,operations}` 仍有未切的角度（结算回执乱序、批次归属、清理重试预算）；
`tools/acp-agents/*`（9 页，整组零采）、`tools/{tts,swarm}`、`gateway/{sandboxing,security}/*` 两组共 29 页、
`gateway/doctor/*`（8 页）、`plugins/{codex-harness,manifest,architecture-internals}/*`、
`concepts/{qa-e2e-automation,active-memory/advanced-options}`。以上均为 `.md` 直取可用、且与既有 1063 篇无来源重叠的子树。

## 三十、第 210 批（2026-11-26）：教程首次开采 ACP 会话账、语音合成权限、沙箱边界与审计预算（1063 → 1083）

**一、基线**

起始 HEAD `1bb1dfdb`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1063、快讯 13、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15580 条 `loc`、英文根路径 1477 条、未采 1207 条；
44 个候选页 `.md` 直取 44/44 全部 200，正文 1.5k–107k。代理 `127.0.0.1:7897` 未起（curl exit 7），
属「代理通道缺失」而非「素材缺失」，全部走 node 直连；push 后线上复核同样走 node 直连。

**二、本批产出：教程页 20 条（1063 → 1083，`tutorials.xml` 1063 → 1083）**

素材首次系统开采五棵此前零采子树：`tools/acp-agents/{bindings,sessions,delivery,controls}`（7 篇）、
`tools/tts/{commands,personas,field-reference}`（4 篇）、`gateway/sandboxing/{what-gets-sandboxed,ssh-backend,setup-command}` 与索引页（4 篇）、
`gateway/security/{tool-permissions,audit-checks}`（4 篇）、`gateway/doctor/state-and-sessions`（1 篇）。
此前 `gateway/sandboxing` 只采过 `workspace-access`、`modes-scope-and-backend`、`multiple-folders-for-one-agent` 三页，
本轮四页均为新页；ACP 与 TTS 两棵子树整组首采。

二十条主线：ACP 子会话模型四级回落与「超时只能改全局默认」/ 恢复 ID 的归属检查与「查不到不枚举」/
模型与思考逐项保存、省略不等于重置 / ACP 跑在宿主上而沙箱不包 harness / 受理与送达两个字段 /
steer 只排队且会被 cancel 带走 / 运行控制按所有者与管理员分档 / TTS 指令的三道闸门与代码块例外 /
本地偏好与主配置分工、坏文件改写拒绝 / 角色与提供方两层解析与三档 fallbackPolicy /
4096 硬上限与 30 秒的三个来源、1500 与 4096 不是同一个数 / 沙箱 ls 的分页游标与「没有桥就隐藏」/
SSH 后端播种一次、远端即真相、凭据内联优先 / setupCommand 只跑一次与失败后拒绝重放 /
沙箱默认排除托管 GitHub 身份、只读挡不住读 / 跨上下文两个开关要一起关 /
联网污染不剥夺明确归属的所有者权限 / 节点执行的两层策略与不可改的执行计划 /
深度审计的扫描预算与截断语义 / 相对路径会话库在 systemd 下长出第二个库。

**三、新方法论 72–74（已写入 SOP）**

- 72：`tools/acp-agents/*` 为「外部 harness 的会话账」，写归属、恢复、投递三处分开判定；
  判据「一个归属判定 + 一条只查一次就作废的 ID + 两个不能互相推导的返回值」。
- 73：`tools/tts/*` 的产能在「权限与范围的错位」：默认关闭的提供方开关、只对单次生效的覆盖、读失败时行为相反的分支。
- 74：沙箱与安全页的剩余角度是「边界没说到的地方」：不进边界的例外、一次性动作失败后拒绝重放、扫描预算与截断语义。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径）：工具 1293、原创池 1127、四条件通过 1127 ==
`tools.xml` 1127（池内未通过 0）；教程 1083、≥600 字 1083 == `tutorials.xml` 1083；
快讯 13 == `news.xml` 13；可索引合计 **1127 + 1083 + 13 = 2223**。
20 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（修正 1 处与
`openclaw-pairing-scope-derivation` 撞的「命令载荷里的 shell 文本」）；红线词 0、金额 0；
标签闭合 20/20；h2 6–9；字数 710–913；正文全部含 OpenClaw 自身名（补 4 篇）。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。
提交 `c05ea591`，push 成功（`1bb1dfdb..c05ea591`）。
线上复核（部署约 4 分钟生效）：`/tutorials/openclaw-acp-host-runtime-boundary` 与
`/tutorials/openclaw-tts-input-cap-and-timeout` 均 200、自指 canonical、无 noindex；
生产 `tutorials.xml` 1083 且含新 slug、`tools.xml` 1127、`news.xml` 13；
`robots.txt` 200 且放行 GPTBot/ClaudeBot 并指向 `sitemap-index.xml`。

**五、下一批建议**

`tools/acp-agents/{quickstart,runbook,troubleshooting}` 与 `tools/acp-agents-setup`(26k) 仍未成篇；
`tools/tts/{configuration,output,api,quickstart}` 四页可继续切（输出格式与自动摘要行为、提供方矩阵）；
`gateway/sandboxing/{docker-backend(15k),images-and-setup,podman-backend,crabbox-backend}` 未采；
`gateway/security/{exposure-runbook,hardened-baseline,access-control,browser-control}` 未采；
`gateway/doctor/config-migrations`(107k) 只切了 0 篇，`{checks,gateway-and-services,provider-repairs,workspace-and-dreams}` 仍有余量；
`concepts/qa-e2e-automation/*`（9 页）整组零采。以上均为 `.md` 直取可用、且与既有 1083 篇无来源重叠的子树。

## 三十一、第 211 批（2026-11-27）：教程首次开采 QA 栈、容器后端页与遥测导出面（1083 → 1104）

**一、基线**

起始 HEAD `897ee83d`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1083、快讯 15、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15581 条 `loc`、英文根路径 1478 条、未采 1194 条；
40 个候选页 `.md` 直取 40/40 全部 200，正文 2.0k–34k。代理 `127.0.0.1:7897` 未起（curl exit 7），
属「代理通道缺失」而非「素材缺失」，全部走 node 直连；push 后线上复核同样走 node 直连。

**二、本批产出：教程页 21 条（1083 → 1104，`tutorials.xml` 1083 → 1104）**

素材首次系统开采四块此前零采的文档面：`concepts/qa-e2e-automation/*`（5 篇，整组此前零采）、
`gateway/sandboxing/{docker,podman}-backend`（6 篇，此前该子树只采过三页概念性页面）、
`gateway/security/{access-control,exposure-runbook,browser-control}`（4 篇）、
`gateway/opentelemetry/{privacy-and-trace-context,spans-and-events}`（3 篇），
另 `gateway/doctor/{checks,workspace-and-dreams}`（3 篇）。

二十一条主线：QA Lab 的 409 与 503 两种拒绝语义、排空不取消 / 证据实例身份与「空结果不是通过」/
覆盖清单是发现工具而非闸门 / 角色评测的盲评与思考档默认 / `execution.channels` 是「或」而展开后要求「全过」/
Docker 默认无出网与 tmpfs 三档封顶 / 空闲停止 15 分钟与每轮 32 次尝试 / DooD 只认 bind 来源 /
rootless Podman 的 keep-id 与非零 UID 与宿主 init / 引擎 URI 记录与「连接已改变」/ 密钥环配额只回收一个 LRU 沙箱 /
私聊四档与配对码一小时三条待批 / 触发授权与上下文可见性是两件事 / 暴露面五种模式与回滚顺序 /
SSRF 默认不查中间跳转 / 弃用模型只警告不改引用 / 工作区别名重指向要确认 / 记忆文件合并的 pre-merge 备份 /
正文捕获默认导出的标识白名单 / traceparent 是请求级且握手帧被忽略 / `output.value` 是模型最后一条消息。

**三、新方法论 75–78（已写入 SOP）**

- 75：QA 栈为第二十二层素材，写「一次运行的生命周期与证据归属」；判据「一个状态码的两种含义 + 一个空值不等于通过 + 一条只按单次尝试结算的规则」。
- 76：容器后端页的产能来自「默认值 + 上限 + 被拒绝的来源」；判据「一个默认收紧项 + 一条容量或次数上限 + 一类被明确拒绝的输入」。
- 77：导出面的选题在「默认不导出什么」与「同一字段的两种归属」；判据「一个默认关闭的开关 + 一对同名字段的不同含义 + 一条只到某一步为止的证明」。
- 78：安全页的产能在「拦截点落在哪一层」；判据「一个拦截发生的时机 + 一层它管不到的流量 + 一条只有更严模式才做的检查」。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径）：工具 1293、原创池 1127、四条件通过 1127 ==
`tools.xml` 1127（池内未通过 0）；教程 1104、≥600 字 1104 == `tutorials.xml` 1104；
快讯 15 == `news.xml` 15；可索引合计 **1127 + 1104 + 15 = 2246**。
21 个新 slug 全部命中 `tutorials.xml`；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（修正 1 处与私聊页撞的
「不止一个人能私聊机器人」）；红线词 0、金额 0；标签闭合 21/21；h2 6–8；字数 752–1217；
正文全部含 OpenClaw 自身名（补 6 篇）。`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

`concepts/qa-e2e-automation/{channel-qa-reference,slack-qa,whatsapp-and-credentials,scenario-coverage,extending-the-stack}`
五页已抓未切（本批只切了 `operator-flow`、`qa-reporting`、`command-surface` 三页），可再出 4–6 篇；`gateway/sandboxing/{images-and-setup,crabbox-backend,supported-capability-matrix}`
未成篇；`gateway/security/{running-the-audit,operator-incident-response,hardened-baseline}` 只读了部分；
`gateway/doctor/{gateway-and-services(34k),provider-repairs,running}` 未切；
`gateway/opentelemetry/{model-calls-and-metrics(28k),configuration(17k),setup}` 仍有大量未采事实；
`gateway/config-{agents,tools,channels}/*`（23 页）与 `tools/acp-agents/{quickstart,runbook,troubleshooting}`、
`tools/acp-agents-setup`(26k) 仍未成篇。以上均为 `.md` 直取可用、与既有 1104 篇无来源重叠的子树。

## 三十二、第 212 批（2026-11-28）：教程首次开采「配置层」——模型槽位、会话保留、压缩预算、绑定顺序（1104 → 1125）

**一、基线**

起始 HEAD `5d991614`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1104、快讯 14（解读 ≥180 字 14 == `news.xml` 14）、工作区干净。
按任务口径未动工具页与 `news.json`。`docs.openclaw.ai/sitemap.xml` 本轮 15581 条 `loc`、英文根路径 1478 条、
未采约 1196 条；44 个候选页 `.md` 直取 44/44 全部 200，正文 1.6k–86k。代理 `127.0.0.1:7897` 未起（curl 000），
属「代理通道缺失」而非「素材缺失」，抓取与线上复核全部走 node 直连。

**二、本批产出：教程页 21 条（1104 → 1125，`tutorials.xml` 1104 → 1125）**

素材首次系统开采 `gateway/config-agents/*` 这棵此前零采的子树（6 页切 21 篇，平均一页 3.5 篇）：
`models`（6）、`sessions`（5）、`heartbeat-compaction-and-streaming`（4）、`entries-and-multi-agent`（3）、
`workspace-and-bootstrap`（2）、`messages-and-talk`（1）。这批与既有 1104 篇 14 字滑窗跨文 0、批内 0。

二十一条主线：`modelSelectionScope` 缺省只改当前会话、Telegram 与本地 TUI 永远只改会话 /
48 小时是每次尝试的预算且每个回落重新领一份、0 才是不限时 / utilityModel 与主模型回落是两条独立链、
`""` 表示跳过 / imageModel 是补位、pdfModel 三段回落、生成类槽位按提供方顺序推断 /
contextWindow 与 contextTokens 两件事、merge 模式不禁用模型发现 / 同一个空数组在 modelPolicy 与
skills、allowAgents、agentToAgent.send 四处含义相反 / reset 缺省 none、daily 与 idle 看不同时间戳、
后台写入不续命 / communication 双向缺省 always、三条相邻机制不能被它替代 / maxEntries 受保护行会顶住上限 /
磁盘预算四步回收顺序与清零的三种写法 / 冷存储默认 30 天、面板嵌入字节不能重复相加 / 压缩超时是一个窗口、
整轮十个窗口 / 示例 50000 不等于默认 20000、摘要另有 16000 上限 / 修剪只改内存、软修剪保留首尾 /
分段流式非 Telegram 需显式开、QQ 例外 / 绑定六级匹配、显式舰队无命中即拒绝 / agent 级 model 写字符串即严格、
cron 的继承规则又不同 / 子代理 8 并发、5 准入、5 层深度 / USER.md 固定 4000 只能调低 / 四本上下文预算各管一段 /
队列缺省 steer、cap 20 超出留摘要、协作转向缺省为真。

**三、新方法论 79–81（已写入 SOP）**

- 79：`gateway/config-agents/*` 是第二十三层素材——**配置层**，写的是「同一个动作在不同层级的缺省方向」。
  判据「一个默认值与相邻层相反 + 一个只能收紧不能放宽的上限 + 一处空值或清零的特殊语义」，
  一页可切 3–5 篇（`models` 一页切 6 篇、`sessions` 一页切 5 篇）。
- 80：**示例块里的数字不等于默认值**。`keepRecentTokens` 示例写 50000、正文写默认 20000；
  参数页要按「默认」那一句读，示例只当写法参考，否则会把调参基线整体抬高。
- 81：**同名不同层要先认层再调**。`timeoutSeconds` 在模型尝试（48 小时、每回落各一份）与压缩
  （180 秒无进展窗口、整轮十窗口）两处语义完全不同，调错地方既不生效也不报错。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径）：工具 1293、原创池 1127、四条件通过 1127 ==
`tools.xml` 1127（池内未通过 0）；教程 1125、≥600 字 1125 == `tutorials.xml` 1125；
快讯 14 == `news.xml` 14；可索引合计 **1127 + 1125 + 14 = 2266**。
21 个新 slug 全部命中 `tutorials.xml`；14 字滑窗跨文 0、批内 0（一次通过）；红线词 0（修正 1 处「实测一次」）、
金额 0；标签闭合 21/21；h2 5–7；字数 712–864；12 篇补入 OpenClaw 自身名。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。
提交（内容 + 本记录 + 方法论），push 后线上复核两个新页 200、自指 canonical、无 noindex；`robots.txt` 200
且放行 GPTBot/ClaudeBot、含 Sitemap 行。

**五、下一批建议**

`gateway/config-tools/*` 七页本轮已抓未切，是最现成的产能：`tool-policy`（profile 只选工具不授权、
`allow` 写 write 会带上 apply_patch 而 `deny` 不会、沙箱工具门会让 MCP 工具静默消失）、
`custom-providers`（自定义 baseUrl 即网络信任决策、无 usage 时标记不可用而非 0、`supportsStrictMode` 两头缺省相反）、
`github-identity`（50k，allowInSandbox 默认 false、OAuth 8 小时与 60 秒缓存、恢复节奏 1/2 分钟与三次或一小时停止）、
`sessions-and-subagents`、`built-in-tools`、`provider-examples`。
`gateway/config-channels/*`（7 页）整组零采，其中 `mention-gating-and-history`、`shared-policies` 密度较高。
其余：`gateway/doctor/config-migrations`（86k，本轮仅略读）、`concepts/qa-e2e-automation` 余 5 页、
`gateway/sandboxing/{images-and-setup,crabbox-backend,openshell-backend,supported-capability-matrix}`、
`tools/acp-agents-setup`（20k）。以上均为 `.md` 直取可用、与既有 1125 篇无来源重叠的子树。

## 三十三、第 213 批（2026-11-29）：教程首次开采工具配置层与渠道配置层（1125 → 1145）

**一、基线**

起始 HEAD `1e031eab`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，
池外 166 条为 noindex）、教程 1125、快讯 14（解读 ≥180 字 14 == `news.xml` 14）、工作区干净。
按任务口径未动工具页与 `news.json`。`docs.openclaw.ai/sitemap.xml` 本轮 15582 条 `loc`、英文根路径 1479 条；
`gateway/config-tools/*` 与 `gateway/config-channels/*` 两棵子树此前整组零采，14 个候选页 `.md` 直取 14/14 全部 200，
正文 5.3k–60k。代理 `127.0.0.1:7897` 未起（curl exit 7），属「代理通道缺失」而非「素材缺失」，
抓取与线上复核全部走 node 直连。

**二、本批产出：教程页 20 条（1125 → 1145，`tutorials.xml` 1125 → 1145）**

素材首次系统开采两棵此前零采的配置子树：`gateway/config-tools/{tool-policy,built-in-tools,custom-providers,sessions-and-subagents,github-identity}`
（16 篇）与 `gateway/config-channels/{mention-gating-and-history,commands,shared-policies}`（4 篇）。
两棵子树的索引页（`config-tools` 7.5k、`config-channels` 5.4k）本轮核验为纯锚点跳转表，无正文，选题全部从子页取。
与既有 1125 篇 14 字滑窗跨文 0、批内 0（修正 2 处：与 `openclaw-sandbox-tool-policy-layers` 撞的「工具策略按名字过滤」、
与 `openclaw-codex-tool-timeout-order` 撞的「作用于请求本身」）。

二十条主线：档案只选工具不授权、full 与未设置档案在插件工具上不同 / `allow: ["write"]` 会带上 `apply_patch` 而
`deny` 不会、allow 与 alsoAllow 不能并存 / 沙箱 MCP 白名单写的是前缀化后的服务器名（`Outlook Graph` → `outlook-graph`）/
按模型的执行上限只往下压、人问胜过复核器自动 / 发件人键六种前缀与固定匹配顺序、代理级空对象也覆盖 /
部署级白名单拒绝通配与工具组、空数组等于全禁、hook 改不动 / 委派审批三态（省略 / false 在 Full Access 下也算数 / true 是常驻授权）/
重复护栏比名字与参数不比结果，第三次提示、第二十次结束回合 / 取回的字符上限被天花板钳制、字节上限有自己的区间 /
媒体模型只有一份清单、capabilities 决定分流 / baseUrl 即网络信任决策（精确源 + 三类例外 + 私网开关是退出项）/
strict 字段三处缺省方向相反、顶层指令只有两家默认开 / 无用量标成不可用而非零、估算补不回账单 /
显式认证覆盖空凭据是错误不回落 / 全局空名单全放开而代理级 `send: []` 全禁 / 会话可见性默认全部、沙箱按派生钳制 /
GitHub 执行前校验失败即拒绝、只注入一个变量家族 / 群聊可见回复切工具模式的「打字完沉默」与一次恢复重试 /
账号级 `dms` 映射是整份替换、两个历史窗口计不同单位 / 所有者名单取决于渠道能否证明发送者。

**三、新方法论 82–84（已写入 SOP）**

- 82：`gateway/config-tools/*` 与 `config-channels/*` 是第二十四层素材——**配置层的外部面**，
  写的是「同一份名单在两层里的空值方向相反」；判据「一个空值在两处含义相反 + 一条只能收紧的上限 + 一处配了但不生效的键」。
- 83：**同名名单要先认层再改**。`commands.allowFrom`（命令授权唯一源）vs `commands.ownerAllowFrom`（所有者档位）、
  `tools.sessions.visibility`（工具能看谁）vs 运维侧的 `sessions.others`（人能看谁），两两都不同层。
- 84：**文档站拆页后，索引页只剩锚点表，素材全在子页。** `config-tools` 与 `config-channels` 两个索引页核验为纯跳转表
  （7.5k/5.4k，零正文），若按索引页正文长度判「这一棵没料」会整组跳过；判据是子页数量与 `.md` 直取字数。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径，按 `lib/tools.ts` 的 `toolPlainText`/`isCleanToolName` 实现）：
工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池内未通过 0）；教程 1145、≥600 字 1145 ==
`tutorials.xml` 1145；快讯 14 == `news.xml` 14；可索引合计 **1127 + 1145 + 14 = 2286**。
20 个新 slug 全部命中 `tutorials.xml`；红线词 0（修正 1 处「实测」、1 处「体验」）、金额 0；标签闭合 20/20；
h2 5–8；字数 785–1225；正文全部含 OpenClaw 自身名。
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

`gateway/config-channels/{personal-messaging,community-chat,workplace-chat}` 三页本轮已抓未切，是最现成的产能
（Telegram 的 `apiRoot` 只填根与本地文件根白名单、iMessage 的 SSH 包装三路径分别在哪解释与 TCC -1743、
Discord 的 `presenceEvents` 快照播种与 300 秒静默/8 条 60 秒限速、`allowBots` 默认接受与 `"mentions"` 档、
Matrix 的 `autoJoin` 默认关与代理/私网两个独立开关、Slack 的 `postAs: "user"` 只要一对 token）。
`gateway/config-tools/{provider-examples,built-in-tools 余项}` 仍有未采事实（九个提供方的 worked config、
`tools.exec` 的四个时间值、`tools.updatePlan` 的 kill switch 与 `progress_card` 改名映射）。
`gateway/config-agents/*` 余量与 `gateway/doctor/config-migrations`（86k）仍未开采。以上均为 `.md` 直取可用。

## 三十四、第 214 批（2026-11-30）：教程首次开采渠道文档层（1145 → 1167）

**一、基线**

起始 HEAD `c6c2a38e`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，池外 166 条 noindex）、
教程 1145、快讯 13（`news.xml` 13）、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15582 条 `loc`、英文根路径 1479、未采 1170；35 个候选页 `.md` 直取 35/35 全部 200
（1.6k–85k），代理 `127.0.0.1:7897` 未起，属「代理通道缺失」而非「素材缺失」。

**二、本批产出：教程页 22 条（1145 → 1167，`tutorials.xml` 1145 → 1167）**

素材首次系统开采**渠道文档层**：`channels/telegram/{rich-messages,messaging}`、`channels/discord/*`、
`gateway/config-channels/{personal-messaging,community-chat,workplace-chat,shared-policies}`、
`tools/acp-agents/{quickstart,troubleshooting}`、`gateway/sandboxing/images-and-setup`、
`gateway/security/running-the-audit`、`gateway/doctor/{running,provider-repairs}`、
`concepts/qa-e2e-automation/{channel-qa-reference,whatsapp-and-credentials}`。
与既有 1145 篇 14 字滑窗跨文 0、批内 0（修正 2 处：`openclaw-discord-access-control` 的 `ignoreOtherMentions` 描述、
本篇与 `openclaw-telegram-*` 的 `actions.reactions` 同句）；红线词 0（1 处金额示例 `$400-600K` 改为泛指）、标签闭合 22/22；
字数 941–1175；8 篇补入 OpenClaw 自身名。

二十二条主线：`apiRoot` 只填根而 `trustedLocalFileRoots` 是宿主路径白名单 / `joinIntro` 默认开、每房间一次、读不到入群前历史 /
多账号默认账号与「顶层单账号值提升」 / `allowBots` 三档不改可见性 / 2000 字符与 17 行两个上限 /
`presenceEvents` 播种与 7.5 万人上限、300 秒静默与 8 条限速 / `thread` 三键与「0 等于关」 / `postAs: user` 的两套凭据 /
Enterprise Grid 的 `team:` 限定与不可用清单 / Mattermost 三档 chatmode 与 callbackPath≠callbackUrl /
审批 `target` 三档与「频道里只有审批人能按」 / 富消息默认关、20 列表格回落 / widget 的 QuickJS 试跑与 32KB/4KB /
行内按钮五档与 62 字节回调 / 动作默认表里贴纸是例外、编辑不带旧键盘 / ACP 四个可用条件 /
ACP 单条消息 64 MiB 与热会话保留旧值 / 默认镜像不含 Node 且不静默替换 / 浏览器容器 `--no-sandbox` 恒定与三个环境变量 /
`security audit --fix` 只动三件事 / `doctor --lint` 三个退出码与裸 `--json` 恒 0 / QA 证据的三种姿态。

**三、新方法论 85–87（已写入 SOP）**

- 85：渠道文档层写「消息走哪一步、在哪被拒」，配置层写「键在哪个作用域」；判据「一份可用/不可用清单 + 一个身份模式 + 一条限速」，
  一页可切 3 篇以上。高产点是**默认值与回落**，不是功能名。
- 86：端到端测试的「通过」要分级，`user-path` / `direct-gateway` / `native-approval` 不可互换；写评测必须写「证据到哪一步为止」。
- 87：官方明说自动修复只做三件事时，读者要的是「它不动什么 + 剩余手工顺序」，并提醒姿态警告不是漏洞证明。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径，按 `lib/tools.ts` 的 `toolPlainText`/`isCleanToolName` 实现）：
工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池内未通过 0）；教程 1167、≥600 字 1167 ==
`tutorials.xml` 1167；快讯 13 == `news.xml` 13；可索引合计 **1127 + 1167 + 13 = 2307**。
22 个新 slug 全部命中 `tutorials.xml`；`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

`channels/telegram/{messaging 22k,threads-and-sessions,media,events,troubleshooting}` 与
`channels/discord/{messaging,rich-messages,troubleshooting,sessions}` 已抓未切，是最现成的产能；
`gateway/config-channels/shared-policies` 里 `channels.modelByChannel` 的 DM 键六种形态尚未成篇。
`gateway/doctor/config-migrations`（85k）与 `gateway/doctor/gateway-and-services`（28k）本轮只略读；
`concepts/qa-e2e-automation/{slack-qa,extending-the-stack,scenario-coverage}` 三页未切。
`tools/acp-agents/{runbook,quickstart}` 余量、`gateway/security/{hardened-baseline,operator-incident-response}` 未采。
以上均为 `.md` 直取可用、与既有 1167 篇无来源重叠。

## 三十五、第 215 批（2026-12-01）：教程首次开采渠道「消息行为层」（1167 → 1188）

**一、基线**

起始 HEAD `9d0896a6`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，池外 166 条 noindex）、
教程 1167、快讯 15、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai/sitemap.xml` 本轮 15584 条 `loc`、英文根路径 1481、未采 1161；28 个候选页 `.md` 直取 28/28 全部 200（3.0k–109k）。
代理 `127.0.0.1:7897` 本轮仍未起，抓取与线上复核全部走 node 直连，属「代理通道缺失」而非「素材缺失」。

**二、本批产出：教程页 21 条（1167 → 1188，`tutorials.xml` 1167 → 1188）**

素材首次系统开采**消息行为层**（每个通道的 `messaging` / `threads-and-sessions` / `rich-messages`）：
`channels/telegram/{messaging,threads-and-sessions}`（7）、`channels/discord/{messaging,rich-messages}`（3）、
`channels/slack/{messaging,threads-and-sessions}`（4）、`channels/matrix/threads-and-sessions`（1）、
`channels/imessage/rich-messages`（1）、`channels/msteams/authentication`（1）、`gateway/secrets/operations`（1）、
`gateway/doctor/config-migrations`（2）、`concepts/qa-e2e-automation/extending-the-stack`（1）。
与既有 1167 篇 14 字滑窗跨文 0、批内 0（初稿有 1 处撞句：`replyToMode=off` 的表述与 `openclaw-slack-reply-off-closes-tags`
批内重合 5 窗，已整句改写而非改词）。红线词 0（初稿 5 处「体验」全部改为「形态」）、金额 0、标签闭合 21/21、
h2 5–8、字数 810–1282，正文全部含 OpenClaw 自身名（1 篇初稿缺，已补）。

二十一条主线：入站批处理的五个窗口（300/1500/500 毫秒、12 条与 50000 字符、7.5 秒截止、转发独立 1 秒与 5 秒上限、写 0 只关普通突发）/
预览默认改 progress 后答案不再流进预览、三个 toolProgress 开关各管一档、显式 false 压过 /verbose /
ackReaction 四层解析与默认 group-mentions 不含私聊、scope 无通道级覆盖 / 保留历史与自动窗口是两件事（0 只关注入、上限 200、
每页 50–100、/new 不清保留历史、无数据库版本栅栏）/ 引用回复 1024 UTF-16 与「目标变了只能换消息不能编辑」/
General 话题发送省略 thread_id 而打字状态必须带上、topic 0 在出站前被拒、agentId 不继承 /
bot 建话题的归属判定、2048 条缓存、3 秒根消息归位 / Discord 的 batched 档只给合并批次、内部 ID 不是回复锚点 /
组件单次使用与 30 分钟回调预算、90 字符装不进 100 字符组件 id / 审批人不从 allowFrom 推断、target 三档、30 分钟过期 /
Slack progress 在顶层「什么都没有」、显式 progress 才拉进预览、nativeTaskCards 是唯一例外 / 续卡的 8 分钟与 10 分钟、
maxLines 2–50 / Slack 的 off 连显式标签一起关而 Telegram 不关 / Agent View 三个判定信号、ok 与 internal_error 都算证据 /
Matrix 私聊会话粒度与撞会话的 m.notice、精确房间条目回落到账号而非通配 / iMessage 短 ID 会过期、全 GUID 不跨会话 /
Teams 联邦认证两法、certificateThumbprint 接受但不读 / SecretRef 的五个激活点与 per-call token 不算激活 /
迁移保留窗口按发布日期不按版本号、拒绝退役输入时不动库 / settings.json 四组替换（一个布尔要翻成两个字符串）/
QA 场景文件是唯一真源、按能力分组、搬文件不改 ID。

**三、新方法论 88–90（已写入 SOP）**

- 88：渠道**消息行为层**是独立于配置层与准入层的第三层，写的是「一条消息在通道里经历什么」——批处理窗口、
  预览默认值、确认表情范围、引用上限、回调生命周期。判据「一个时间窗 + 一个默认值变更 + 一个平台侧硬上限」，一页可切 5 篇以上；
  最值钱的一类是**同一个键在两个平台含义相反**（replyToMode=off 在 Slack 连显式标签一起关、在 Telegram 只关隐式）。
- 89：平台侧的「归位 / 补偿」数字是独立选题面：3 秒内的根消息归到新建话题、8 分钟换续卡、10 分钟关流、
  1024 UTF-16 引用上限、约 90 字符装不进 100 字符组件 id。这些来自平台限制而非产品选择，读者搜的正是「为什么偏偏坏在这里」。
- 90：配置迁移层有两个反直觉口径：保留窗口按**发布日期**而不是版本号；以及「接受但不读」的字段（certificateThumbprint）
  与「退役但不动数据」的拒绝语义（拒绝后中间版本仍可用）。判据「一条按时间而非版本的截止线 + 一个接受但不生效的字段 +
  一个拒绝后仍可用的中间态」，一页可切 2–3 篇。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径，按 `lib/tools.ts` 的 `toolPlainText`/`isCleanToolName` 实现）：
工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池内未通过 0）；教程 1188、≥600 字 1188 ==
`tutorials.xml` 1188；快讯 15 == `news.xml` 15；可索引合计 **1127 + 1188 + 15 = 2330**。
21 个新 slug 全部命中 `tutorials.xml`；`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

同一批已抓未切：`channels/telegram/{media 5.4k,events 3.9k,troubleshooting 9.6k}`、`channels/discord/{events 6.5k,troubleshooting 10.7k}`、
`channels/slack/{media 12k,transports 8k}`、`channels/imessage/media`、`channels/matrix/rich-messages`、`channels/msteams/messaging`(12k)。
`gateway/doctor/config-migrations`(109k) 本轮只切 3 段，`retention policy`/`sender tool policies`/`channel ownership during an update`/
`agent roster migration` 之外的子树（`channel webhook listeners`、`missing plugins during migration`、`native Codex recovery`）仍未开采；
`gateway/troubleshooting/{channel-delivery-and-tools,config-validation-and-probes,updates-and-rollbacks}` 与
`gateway/secrets/{runtime-model,secret-store-and-egress}` 已抓未切。以上均为 `.md` 直取可用、与既有 1188 篇无来源重叠。

---

## 三十六、第 216 批（2026-12-02）：教程首次开采密钥出口代理层与「症状优先」排障页（1188 → 1210）

**一、基线**

起始 HEAD `3458b37e`（含一条新闻 cron 提交）。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，池外 166 条 noindex）、
教程 1188、快讯 14、工作区干净。按任务口径未动工具页与 `news.json`。
`docs.openclaw.ai` 本轮 15 个候选页 `.md` 直取 15/15 全部 200（3.2k–30k）。
代理 `127.0.0.1:7897` 本轮仍未起（`curl` exit 7），抓取与线上复核全部走 node 直连，属「代理通道缺失」而非「素材缺失」。

**二、本批产出：教程页 22 条（1188 → 1210，`tutorials.xml` 1188 → 1210）**

素材首次系统开采**密钥出口代理层**（`gateway/secrets/secret-store-and-egress` 一页切 7 篇、`gateway/secrets/runtime-model` 2 篇），
以及**症状优先的排障页**（`channels/{telegram,discord}/troubleshooting` 4 篇）、
渠道媒体与消息行为页（`channels/slack/media` 4 篇、`channels/telegram/media` 2 篇、`channels/msteams/messaging` 2 篇）、
`gateway/troubleshooting/updates-and-rollbacks` 2 篇。
与既有 1188 篇 14 字滑窗跨文 0、批内 0（初稿有 1 处撞句：`already handed to the upstream transport` 的中译与
`openclaw-egress-grant-revocation-order` 重合 3 窗，已改写为「上游已经接手的字节…不会被收回」）；
红线词 0（初稿 1 处「体验」改为「呈现效果」）、金额 0、标签闭合 22/22、h2 5–8、字数 703–1109。
初稿 7 篇缺 OpenClaw 自身名，已逐篇补写进首段或小节。

二十二条主线：哨兵只替换 URL／头／流式正文，WebSocket 只到握手、帧不换、HTTP/2 上游与非 443 不支持、明文一律拒 /
主机绑定精确匹配（小写 punycode、无通配无端口）、重复 `--allow-host` 是整体替换、拒绝时报出确切命令、
绑定不等于主机可信（反射与 DNS 劫持两条）／流量白名单省略=不限制、空数组=锁定、绑定主机与 bypassHosts 自动放行、
只约束配合的客户端／授权在审批与启动检查后创建，退出/启动失败/取消/超时四种撤销，取消先撤销再终止进程，
已交给上游的字节不可召回，快照按进程固定且先判目标再解明文，base64 不是加密／
带 `Content-Length` ≤100 MiB 整包进内存、128 MiB 共享预算 + 256 KiB 余量 + 64 在途、超限 503、5 分钟含连接建立、
审计记发送完成而非准备完成／十年 CA 但私钥属进程、一天叶证书最后一小时续、128 主机证书缓存、七天预警、
降级时 RPC 仍可达故不能当证据、emSign ECC G3 根被排除／bypassHosts 盲隧道里哨兵是密文故安全、
HTTPS 走上游 CONNECT、NO_PROXY 漏 loopback 会把本地目标转给上游代理自己的回环口／
非活动面只发 `SECRETS_REF_IGNORED_INACTIVE_SURFACE`、五类非活动面、自动模式下搜索密钥按优先级择优后其余转非活动、
`SECRETS_GATEWAY_AUTH_SURFACE` 与本地配置优先于环境变量／env 条目注入网关托管 exec（继承值之后、显式传参之前）、
到不了 Codex 原生 shell 与沙箱、快照停在一次运行的首次执行／Slack 听写不向第三方应用发事件、
音频片段是文件且需 `files:read`、两者保留策略不同／无字幕片段靠说出提及词过门槛（先授权再投机转写、不命中连转写一起丢）／
八份文件上限与 `omitted: 8-file limit`、下载失败按跳过而非不支持格式、20 MB 与转写 `maxBytes` 两条上限／
线程根附件只在新建或重置会话时注入／Teams `replyStyle` 四层解析 + 由 `requireMention` 派生的隐式默认、
群聊与私聊的主动发送恒为顶层／群聊发文件必须绕 SharePoint、按用户链接、成员查询失败即失败而不放宽／
Telegram 相册十张一组、字幕挂第一张、余数单发、字幕走 HTML 不走富消息块／附件下载两分钟按消息算、
超时仍投递并留 `[media unavailable: download failed]`、网关关闭属整条重放／裸代理变量管不到媒体 DNS、
`198.18.0.0/15` 已默认放行、`dangerouslyAllowPrivateNetwork` 不修 DNS／最终文本只重发一次故可能重复、
媒体与交互载荷不重放、已入持久队列的消息走另一套策略／Discord 无渠道级超时、五分钟释放派发槽位、
八次后进死信、失败回复需重新鉴权且 15 秒上限／`meta.lastTouchedVersion` 拦下六个动作、三步修法、
降级不得删字段或绕过闸门／回滚后协议不匹配是陈旧客户端还在连，三步清理而不是放宽协议。

**三、新方法论 91–93（已写入 SOP）**

- 91：出口代理层的可写量来自「替换发生在哪一层」与「撤销的时机」，不是功能清单。判据：一页里同时出现
  「一份替换位置清单 + 一条协议或端口限制 + 一个不可召回的动作」，就能切 5 篇以上
  （`secret-store-and-egress` 一页切 7 篇）。
- 92：`channels/*/troubleshooting` 是独立于配置层的「症状优先」素材面，写的是「谁在重试、重试几次、通知的前置条件」。
  判据：一页里同时出现「一个可重试判定 + 一条次数或时间上限 + 一条通知的前置条件」，就能切 2–3 篇。
- 93：同一件事存在两条路径时，先写「哪条路径能拿到数据」，再写配置。Slack 的听写与音频片段是最好的例子：
  前者从不产生第三方可消费的事件，因此任何权限或清单改动都不会让它生效——这类边界必须在文章第一段说清，
  否则读者会把能力缺失当成配置错误。

**四、自检与提交**

独立复算（与 `scripts/generate-sitemap.mjs` 同口径，按 `lib/tools.ts` 的 `toolPlainText`/`isCleanToolName` 实现）：
工具 1293、原创池 1127、四条件通过 1127 == `tools.xml` 1127（池内未通过 0）；教程 1210、≥600 字 1210 ==
`tutorials.xml` 1210；快讯 14 == `news.xml` 14；可索引合计 **1127 + 1210 + 14 = 2351**。
22 个新 slug 全部命中 `tutorials.xml`；`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算。

**五、下一批建议**

`gateway/secrets/secret-store-and-egress` 仍有未切角度：作业级 setup 授权（`withSetupSecretEgress` 与
`settings.setupSecrets` 的有界映射）、Crabbox 前景命令的模型凭据（75 秒清理、`--timeout` 默认 600、detach 即失去访问）、
以及 file 型 SecretRef 在 config `env` 块里永不解析这条坑。
本批已抓未切：`channels/discord/events`、`channels/telegram/events`、`channels/slack/transports`、
`channels/imessage/media`、`channels/matrix/rich-messages`、`gateway/troubleshooting/config-validation-and-probes`。
`channels/discord/troubleshooting` 的 `ERR_MODULE_NOT_FOUND`（`--preserve-symlinks` 下重装无效）与 READY 超时
（启动 15 秒、运行时 30 秒）两条本批未写，素材够但不适合与已写条目同源连排，可留给下一批。

---

## 三十七、第 217 批（2026-12-15）：教程首次开采配置校验恢复、Slack 富交互块与 Matrix 原生审批（1210 → 1232）

**一、基线**

起始 HEAD `99d716ad`。工具 1293、原创池 1127（四条件通过 1127 == `tools.xml` 1127，池外 166 条 noindex）、
教程 1210、快讯 14、工作区干净。按 docs 第三十六节口径执行，未动工具页与 `news.json`。
`docs.openclaw.ai` 本轮 14 个候选页 `.md` 直取 14/14 全部 200（2.4k–25.7k）；
代理 `127.0.0.1:7897` 未探测，全部走 node 直连。

**二、本批产出：教程页 22 条（1210 → 1232，`tutorials.xml` 1210 → 1232）**

素材首次开采**配置校验与恢复层**（`gateway/troubleshooting/config-validation-and-probes` 2 篇：被拒副本与 32 份轮转、
probe 警告码）、**Slack 富交互层**（`channels/slack/rich-messages` 6 篇：图表块限额、表格块限额、模态框插件路由、
原生审批授权差异）、**Slack 传输运行时层**（`channels/slack/transports` 2 篇：socketMode 退役键与重连退避、
relay 模式的路由边界与代理）、**Matrix 富消息与审批**（`channels/matrix/rich-messages` 2 篇：结构化控件与长提示分片、
原生审批授权）、**Discord 运行时与排障**（`channels/discord/{events,troubleshooting}` 3 篇：autoPresence 三档映射、
成对护栏预算、启动期模块缺失与 READY 双窗口）、**Telegram 运行时面**（`channels/telegram/events` 2 篇：回应与话题缓存、
errorPolicy 与 configWrites）、**iMessage 媒体与恢复**（`channels/imessage/{media,messaging}` 2 篇：附件/分片/地址、
停机补收与 15 分钟年龄栅栏）、**密钥出口代理剩余角度**（`gateway/secrets/secret-store-and-egress` 5 篇：库条目两类模式、
写入刷新与 secrets 工具、来源 Basic 认证与持久命令省略、作业级 setup 授权、Crabbox 前景模型凭据）。
与既有 1210 篇 14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 1 处跨文撞句「可以把哨兵编码进用户名或密码」、
1 处批内撞句「作为 OpenClaw 的原生审批客户端」均已改写）；红线词 0、金额 0、标签闭合 22/22、h2 5、字数 725–1479。
初稿 1 篇缺 OpenClaw 自身名（probe 警告码），已补入首句。

二十二条主线：共享密钥库 secret 只写不可读、无 reveal RPC、惰性直到被引用，env 可见且明文进网关托管 exec、
不达 Codex/ACP/沙箱/远程 node、值上限 64 KiB、落盘不加密走 0600/0700／写入只刷新被引用的名字、
在线保存成功刷新失败不回滚走 `secrets reload`、`secrets` 工具的遮罩输入不进对话抄本、提示绑定请求方且提交即终态、
32 MiB 读预算超限显式失败／代理 Basic 认证 407、来源 Basic 只解 `Authorization: Basic` 并重编码、`Proxy-Authorization`
转发前移除、未知/篡改/目的不符失败关闭、不跟随重定向、持久命令启动不带授权与哨兵且结果报告省略数量／
作业级 setup 只读被点名 secret、devcontainer 只能从 `settings.setupSecrets` 白名单点名、Crabbox 0.79.2+ 公网 HTTPS 下载、
明文 HTTP 直连、只导出 HTTPS 代理并取消继承 HTTP_PROXY、旧 `setupEnv` 要 doctor 修／Crabbox 前景命令模型凭据留宿主、
需独占协调器租约与 API-key SecretRef、只走 HTTPS 443 的 responses/completions、`--timeout` 默认 600、清理宽限 75 秒、
桥只放行所选主机不阻直连、客户端要认代理与 CA、脱离终端即失去访问、撤销不证明远端进程退出／autoPresence 三档映射
online/idle/dnd、min≤interval、活动类型 4 为默认且 Streaming 与 activityUrl 互相绑定／allowBots 三档、mentions 不认
reply ping、每条独立机器人帖各自满足条件、成对护栏按账号频道机器人对计数、20 条/60 秒、冷却 60 秒、四层优先级／
`--preserve-symlinks` 导致 ERR_MODULE_NOT_FOUND 重装无效、元数据查询 30 秒、READY 启动 15 秒重连 30 秒、
权限探测只认数字频道 ID、Discord 附件不继承 SSRF 私网放行／Telegram 回应以 message_reaction 到达、付费回应忽略、
own 靠已发消息缓存、话题从有界缓存按三键找回、缺失或错作用域跳过并警告、requireTopic 下丢弃／errorPolicy 三档默认
always、once 按唯一错误+冷却、重启保存回复提示不用重发、未保存则请重问、configWrites 默认开含群迁移与 /config／
Socket Mode pong 超时固定 15 秒不可配、socketMode 退休三键由 doctor --fix 删且保留自加键、应用消息不等于传输存活、
退避 2→30 秒、永久凭据错误快失败、一次中断共用一个起点不续两分钟宽限／relay 必须 wss、路由器 hello 身份断开即清、
ping/pong 探活不靠沉默、遵守代理环境与 CONNECT 隧道、代理错误不静默直连、Slack 多连接可把载荷投到任意一条／
图表标题与轴标签 50 字符、饼图 1–12 正值段、线柱面积 1–12 系列且 1–20 分类、标签 20 字符、每消息最多两个
data_visualization、超量顺延后续消息、invalid_blocks 移除原生数据块保留并级控件并转可见文本／表格 1–20 列、
1–100 数据行加表头、行内单元格数一致、整消息 10,000 字符、Markdown 管道表不提升、编辑超限显式报错不截断、
兜底保持字面量防提及、`response_url` 五次调用预算、入站旧式表格转 TSV、无兜底日期转 ISO UTC／模态框
callback_id 前缀或 private_metadata 路由、处理器拿 view_submission/view_closed 与原始 stateValues、要系统事件须留路由字段、
返回值 summary/reference/data 进脱敏紧凑事件／Slack 执行审批 enabled 需 true/auto 且解析出审批人、插件审批走
approvals.plugin.slack、执行审批人不能批插件、显式空列表全拒、Enterprise Grid 缺工作区范围阻止投递、有按钮就不发
/approve、卡片可能已到就不发第二提示／iMessage 入站附件默认关、只附件消息静默丢弃可能无日志、SCP 严格主机键、
根目录追加合并、出站暂存仅所有者可读并尽力清理、分片 4000 默认、Markdown 样式按 macOS 版本、裸联系人名拒绝需
auto/imessage/sms 前缀／iMessage GUID 墓碑 4 小时 10,000 条、since_rowid 重启补收、重放最多 500 行与约 2 小时、
实时行早于 15 分钟算旧积压被抑制、远程 SSH 窗口更窄、游标读不到即启动失败、抑制日志含 recovery 标志、
catchup 弃用且禁用块由 doctor 移除／Matrix 控件带 presentation 与可读兜底、纯控件也发消息、多附件首事件带控件、
流式定稿保留、审批元数据 com.openclaw.approval、超长提示只第一段挂审批且反应绑第一段、quiet 预览需推送规则／
Matrix 执行与系统审批用 execApprovers 回落 dm.allowFrom、插件审批只走 dm.allowFrom、enabled 留空或 auto 需解析出审批人、
target 默认 dm、三种快捷反应与斜杠命令、频道投递含命令文本仅限可信房间／配置被拒留 .rejected 与 .clobbered、
每路径保留 32 份、自动迁移仅限合格单文件且需整体校验含插件、$include/Nix/更新版本需人工修、
last-known-good 跳过脱敏占位符、size-drop 等签名、恢复推迟的警告／probe 六类警告：SSH 隧道失败仍试直连、
多网关把隧道代理算同一网关多传输、probe_scope_limited 需 operator.read、诊断降级比较 connect.ok 与 connect.rpcOk、
pairing-pending、SecretRef 未解析。

**三、新方法论 94–96（已写入 SOP）**

- 94：通道的「传输运行时层」（`channels/*/transports`、`events`）与配置层、消息行为层并列，写的是「连接怎么活、
  失败怎么退避、凭据怎么换」。判据：一页里同时出现「一个固定超时或退避区间 + 一个退役键 + 一条失败是否重试的判别」，
  就能切 2 篇（`transports` 切 2 篇：退役调优与 relay 边界）。
- 95：富交互面（图表/表格/模态/审批）按「平台硬限制 + 兜底恢复 + 权限名单」三段切，一页可切 4 篇以上；
  最值钱的是「平台未文档化上限」（每消息两张图表）与「被拒后保留什么、丢掉什么」。
- 96：恢复类页面按「文件证据 → 常见签名 → 修复顺序」组织，不要写成命令清单；`*.rejected`、`*.clobbered`
  与 32 份轮转是读者最先看到却最难解释的东西，先解释它们再给命令。

**四、自检与提交**

独立复算：工具 1293、原创池 1127、`tools.xml` 1127（其余 166 noindex）；教程 1232、≥600 字 1232 == `tutorials.xml` 1232；
快讯 14 == `news.xml` 14；可索引合计 **1127 + 1232 + 14 = 2373**。22 个新 slug 全部命中 `tutorials.xml`；
`categories.json` 15 类 count 合计 1293 == 工具总数，无需重算；教程 slug 无重复。

**五、下一批建议**

已抓未切：`channels/matrix/messaging`（入站 SQLite 暂存、首登忽略历史、流式模式、语音转写先于 mention gate、
reaction 解析顺序）、`channels/config-channels/personal-messaging`（WhatsApp 多账号默认、iMessage SSH 包装与
TCC -1743、远程 imsg 0.13.4 限制）、`channels/discord/events` 未写的 reaction 通知四档、gateway proxy 显式代理、
PluralKit 与 configWrites、`gateway/troubleshooting/channel-delivery-and-tools`（automation 跳过策略、node 工具失败签名、
browser 插件被 allowlist 排除与 existing-session 限制）。

---

## 三十八、第 219 批（2026-12-17）：索引面口径变更后，转向精选页「编辑选型笔记」（41 → 61）

**一、基线（以仓库 HEAD 94b017bd 为准）**

- 2026-12-16 AdSense 整改（`6f6df8c3`）引入 `data/curated_tools.json` 白名单：`tools` 40、`tutorials` 空数组；
  教程整批退出索引（全部 noindex，`tutorials.xml` 删除），随后白名单扩至 269 个工具（每分类 ≥20）并上线每日上新机制。
- 当前实况：工具 **1321**、精选白名单 **269**、可索引工具 **269 == `tools.xml` 269**；教程 1232（`tutorials` 白名单 0 → 全部 noindex）；
  快讯 15 == `news.xml` 15；分类页 15 == `categories.xml` 15；静态页 9 == `static-pages.xml` 9。
- 可索引合计 **269 + 15 + 15 + 9 = 308**。
- 结论：docs 第三十七节的「教程页续写」路径与现行白名单冲突，本轮不再新增教程（新增也不可见）；按 `_adsense_remediation_2026-12-16.md`
  「方案 B 深化」转向为可索引的精选工具页补原创内容。

**二、本批产出：精选工具编辑选型笔记 20 条（41 → 61，剩余 208 个精选待补）**

- 新增条目（均为精选白名单内、原有原创资料但缺选型笔记的工具）：`kiro-cli`、`augment-code`、`opencode-ai`、`coderider-gitlab-cn`、
  `alpaca`、`iopaint-com`、`quiver-ai`、`higgsfield-ai`、`hitpaw-com`、`riffusion`、`clipchamp-com`、`keras-io`、`ollama-ai`、
  `prompts-chat`、`gptzero-me`、`framer-ai`、`fast-ai`、`scikit-learn-org`、`tbox-cn`、`trae`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，
  并对 20 个官网逐一做可达性复核（15 个直连 200；其余 5 个当前网络直连失败，沿用既有官方来源，未新增未经核实的事实）。
- 写入方式：追加进 `data/curated_notes.json`，并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-17。
- 质检：新笔记 173–235 字；红线词 0；14 字滑窗跨文 0、批内 0（修正 2 处：coderider/trae 与 keras/fast-ai 的同类推荐句）；
  269 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1321 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 269/1321、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

---

## 三十九、第 220 批（2026-12-18）：精品页编辑选型笔记续补 20 条（61 → 81，另日常 +1 共 82）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `ba399cfc`（含 12-17 日常「精选 +1 learning-prompt / 工具库 +4」与新闻 cron）。工具 **1325**、精选白名单 `curated_tools.json` **270**、
  可索引工具 **270 == `tools.xml` 270**；教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9。
- 可索引合计 **270 + 15 + 15 + 9 = 309**。`categories.json` 15 类 count 合计 1325 == 工具总数。
- 依 docs 第三十八节口径：教程不新增、工具页只补「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 62 → 82，剩余 188 个精选待补）**

- 新增条目：`gamma-app`、`leonardo`、`krea-ai`、`luma`、`devin`、`genspark-ai`、`pika-art`、`viggle-ai`、`pollo-ai`、`reecho`、
  `kt-94xy-com`、`muset`、`longcat-chat`、`tigerbot`、`aixcoder`、`miaobi-xinhuaskl-com`、`zeabur-com`、`glean-com`、
  `cloud-infini-ai-com`、`soundviewai-com`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：本轮网络下 9 个返回 200（viggle、kt-94xy、longcat、tigerbot、aixcoder、miaobi、glean、cloud-infini、soundview），
  其余 11 个当前网络直连超时或 403（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-18），并同步追加到 `data/tools.json` 对应工具正文末节
  「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-18。
- 质检：新笔记 187–236 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 1 处跨文撞句已改写）；
  270 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1325 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 270/1325、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

---

## 四十、第 221 批（2026-12-19）：编辑选型笔记续补 20 条（83 → 103）

**一、基线（以仓库 HEAD 05a64f7a 为准）**

- 起始 HEAD `05a64f7a`（含 12-18 新闻 cron 与日常「精选 +1 / 工具库 +2」）。工具 **1327**、精选白名单 `curated_tools.json` **271** = `tools.xml` 271；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1327 == 工具总数。
- 可索引合计 **271 + 15 + 15 + 9 = 310**。依 docs 第三十八、三十九节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 83 → 103，剩余 168 个精选待补）**

- 新增条目：`tokera`、`feelfish-com`、`chuangfeiai-com`、`paperxie-cn`、`sheyantong-cn`、`if-caiyunai-com`、`loomi-live`、`yizhuan5-com`、
  `effidit-qq-com`、`fanyi-youdao-com`、`miaoda`、`01agent`、`write-youdao-com`、`scidraw-ai`、`lainuoniao`、`imgak-com`、`d-design`、
  `ihuiwa-com`、`omma-build`、`wuli-art`（前 12 条为 AI 写作类，后 8 条为 AI 图像类）。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 19 个直连返回 200，`effidit.qq.com` 本轮直连超时（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-19），并同步追加到 `data/tools.json` 对应工具正文末节
  「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-19。
- 质检：新笔记 170–191 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 6 条与既有资料/教程撞句已改写）；
  271 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1327 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 271/1327、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

---

## 四十一、第 222 批（2026-12-20）：编辑选型笔记续补 20 条（103 → 124 条）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `7b8315b8`（含 12-20 新闻 cron 与日常「精选 +1 / 工具库 +2」）。工具 **1329**、精选白名单 `curated_tools.json` **272** = `tools.xml` 272；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1329 == 工具总数。
- 可索引合计 **272 + 15 + 15 + 9 = 311**。依 docs 第三十八至四十节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 104 → 124，剩余 148 个精选待补）**

- 新增条目：`vocu-ai`、`naturalreaders-com`、`xstudio-music-163-com`、`winclaw-winicssec-com`、`bloome-im`、`teamoteam-com`、
  `aionclaw`、`autoglm-zhipuai-cn`、`reelsagent-com`、`adsturbo-ai`、`skyreels-ai`、`juhuo-cn`、`cueme-cn`、`zoom-workplace`、
  `aijianli-cn`、`domery`、`aippt`、`mastergo-com`、`creatie`、`ribbi-ai`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 17 个直连返回 200，`skyreels.ai` 返回 405，`vocu.ai` 与 `teamoteam.com` 本轮直连超时（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-20），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-20。
- 质检：新笔记 171–191 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 6 条撞句已改写）；
  272 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1329 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 272/1329、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

---

## 四十二、第 223 批（2026-12-21）：编辑选型笔记续补 20 条（125 → 145）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `32099b9b`（含 12-20 新闻 cron 与日常「精选 +1 / 工具库 +2」）。工具 **1331**、精选白名单 `curated_tools.json` **273** = `tools.xml` 273；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1331 == 工具总数。
- 可索引合计 **273 + 15 + 15 + 9 = 312**。依 docs 第三十八至四十一节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 125 → 145，剩余 128 个精选待补）**

- 新增条目：`abeiai-com`、`jianying`、`lingxi-wps`、`dify-ai-cn`、`leewow`、`astronclaw`、`oiioii-ai`、`moonstatistics-com`、
  `visualstudio-microsoft-com`、`sourcegraph-com`、`ibaotu-com`、`fakeyou-com`、`adobe-podcast`、`b-quark-cn`、`sophnet-com`、
  `udacity`、`zh-d2l-ai`、`huggingface-co-3`、`moxby`、`gowinston-ai`（覆盖 AI 图像、视频、办公、智能体、编程、设计、音频、搜索、平台、学习、模型、提示词、检测）。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 15 个直连返回 200；`visualstudio.microsoft.com/zh-hans/services/intellicode` 返回 404、`moxby.com` 返回 403，
  `www.dify-ai.cn`、`www.leewow.com`、`huggingface.co` 本轮直连失败（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-21），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-21。
- 质检：新笔记 194–239 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 63 处与既有资料/笔记撞句、3 处批内撞句已改写）；
  273 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1331 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 273/1331、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 128 个缺笔记，继续每批 20 条；优先选 profile 完整、名称干净、三问素材充足者。

---

## 四十三、第 224 批（2026-12-22）：编辑选型笔记续补 20 条（146 → 166）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `f64ac4bd`（含 12-21 新闻 cron 与日常「精选 +1 / 工具库 +2」）。工具 **1333**、精选白名单 `curated_tools.json` **274** = `tools.xml` 274；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1333 == 工具总数。
- 可索引合计 **274 + 15 + 15 + 9 = 313**。依 docs 第三十八至四十二节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 146 → 166，剩余 108 个精选待补）**

- 新增条目：`instreet-coze-site`、`evomap-ai`、`inscode-net`、`jan-ai`、`deepfloyd-ai`、`calicat`、`ai-bot-cn`、`deeplearning4j-suite-overview`、
  `nafy-ai`、`tunee-ai`、`tokendance-space`、`loomy`、`douhuiai-com`、`lobe`、`splash`、`proofig-com`、`promptperfect`、`mornai-cn`、`kaisouai-com`、`world-liberty-financ`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 14 个直连返回 200；`douhuiai.com` 403、`deepfloyd.ai/deepfloyd-if` 404，`jan.ai`/`kaisouai.com`/`mornai.cn`/`promptperfect.jina.ai`/`worldclaw.ai` 本轮直连失败（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-22），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-22。
- 质检：新笔记 197–250 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿修正 6 条与自身 profile/既有笔记的撞句、1 处红线词「编辑部」改写，并压缩 3 条超长稿）；
  274 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1333 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 274/1333、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 108 个缺笔记，继续每批 20 条；优先选 profile 完整、名称干净、三问素材充足者（剩余名单中资料 ≥900 字者：`looka-com`、`xue8nav-com`、`prompts-explinks-com`、`github-com-5`、`prompt-phodal-com`、`ibm-com`、`mxnet-apache-org`）。

---

## 四十四、第 225 批（2026-12-23）：编辑选型笔记续补 20 条（167 → 187）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `9a7ca53e`（含 12-22 新闻 cron 与日常「精选 +1 / 工具库 +4」）。工具 **1337**、精选白名单 `curated_tools.json` **275** = `tools.xml` 275；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1337 == 工具总数。
- 可索引合计 **275 + 15 + 15 + 9 = 314**。依 docs 第三十八至四十三节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 167 → 187，剩余 88 个精选待补）**

- 新增条目：`xue8nav-com`、`prompts-explinks-com`、`github-com-5`、`prompt-phodal-com`、`logo-aliyun-com`、`wondercraft-ai`、`gapp-so`、`boxy`、
  `snack-prompt`、`wenduoduo`、`uizard-ai`、`sketch2code`、`creao-ai`、`muse-meta`、`tokenpony-cn`、`metavoice`、`public-prompts`、
  `gumloop-com`、`chatdev-modelbest-cn`、`logoai`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 14 个直连返回 200；`prompt.phodal.com` 证书过期、`prompts.explinks.com` 返回 502、`themetavoice.xyz` 返回 525、
  `chatdev.modelbest.cn` 域名解析失败、`muse.ai` 连接超时（`ai.meta.com` 本轮亦超时，沿用 profile 既有官方来源，未编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-23），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-23。
- 质检：新笔记 187–229 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿 4 处与 profile/既有笔记撞句已改写：Muse 来源句、Token Pony 衔接句、Gumloop 监控句）；
  275 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1337 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 275/1337、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 88 个缺笔记，继续每批 20 条；优先 profile 较完整、名称干净者：`studycorgi-com`、`motiofy`、`soloist-ai`、`alpha-sense-com`、`aidaxue-com`、`dall-e-3`、`obviously-ai`、`cloud-google-com`。

---

## 四十五、第 226 批（2026-12-24）：编辑选型笔记续补 20 条（188 → 208）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `fcb044a8`（含 12-23 新闻 cron 与日常「精选 +1 / 工具库 +2」）。工具 **1339**、精选白名单 `curated_tools.json` **276** = `tools.xml` 276；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1339 == 工具总数。
- 已写笔记 188 条，剩余 88 个精选待补；可索引合计 **276 + 15 + 15 + 9 = 315**。依 docs 第三十八至四十四节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 188 → 208，剩余 68 个精选待补）**

- 新增条目：`sora`、`motiofy`、`chatpdf`、`you-com`、`felo-ai`、`qdrant-tech`、`alpha-sense-com`、`kaggle-com`、`originality-ai`、
  `copyleaks-com`、`smodin-io`、`dall-e-3`、`mxnet-apache-org`、`obviously-ai`、`trancy-org`、`aistudio-baidu-com`、
  `elementsofai-com`、`deepspeed`、`gradio`、`ibm-watsonx-ai`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-24），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-24。
- 质检：新笔记 177–238 字；红线词 0、金额 0、标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿修正 4 处：copyleaks 与自身 profile 枚举句、elementsofai 翻译句、kaggle/mxnet 批内同类句、qdrant「推荐系统」改为「商品匹配」）；276 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1339 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 276/1339、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 68 个缺笔记，继续每批 20 条；优先 profile 较完整、名称干净者：`huimengi`、`astudio`、`pilex`、`tezign`、`nolibox-com`、`yinshu-me`、`moyin-com`、`lianqiai-cn`、`sheepgeo-com`、`aidaxue-com`、`cloud-google-com`。

---

## 四十六、第 227 批（2026-12-25）：编辑选型笔记续补 20 条（209 → 229）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `0ac119af`（含 12-24 新闻 cron 与日常「精选 +1（lingxisuxie-com）/ 工具库 +3」）。工具 **1342**、精选白名单 `curated_tools.json` **277** = `tools.xml` 277；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1342 == 工具总数。
- 已写笔记 209 条（含 12-24 日常新增 shortcut），剩余 68 个精选待补；可索引合计 **277 + 15 + 15 + 9 = 316**。依 docs 第三十八至四十五节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 209 → 229，剩余 48 个精选待补）**

- 新增条目：`huimengi`、`vivix`、`astudio`、`biaodaren`、`pilex`、`tezign`、`hellome`、`ibm-com`、`codewave`、`soloist-ai`、
  `nolibox-com`、`bage`、`miaoxiang`、`cloudmusic-xiaowei`、`moyin-com`、`lianqiai-cn`、`sheepgeo-com`、`searcholic`、`jev`、`day-of-ai`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-25），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-25。
- 质检：新笔记 167–225 字；红线词 0、金额 0、标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿修正 3 处与自身 profile/既有笔记撞句）；
  277 个精选工具正文均 ≥600 字且含自身名（去空白归一后比对）；`categories.json` 15 类 count 合计 1342 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 277/1342、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 48 个缺笔记，继续每批 20 条；优先 profile 较完整、名称干净者：`aishort`、`prompthero-com`、`openart-ai`、`aiprm-com`、`generrated-com`、`localbanana-io`、`xingliu-ai`、`prompt-noonshot-com`、`d-design-6`、`coding-qq-com`。

---

## 四十七、第 228 批（2026-12-26）：编辑选型笔记续补 20 条（230 → 250）

**一、基线（以仓库 HEAD 为准）**

- 起始 HEAD `f5513688`（含 12-26 新闻 cron 与日常「精选 +1（vectorizer-ai）/ 工具库 +2」）。工具 **1344**、精选白名单 `curated_tools.json` **278** = `tools.xml` 278；
  教程 1232 全部 noindex（`tutorials` 白名单为空）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1344 == 工具总数。
- 已写笔记 230 条，剩余 48 个精选待补；可索引合计 **278 + 15 + 15 + 9 = 317**。依 docs 第三十八至四十六节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 230 → 250，剩余 28 个精选待补）**

- 新增条目：`aishort`、`prompthero-com`、`openart-ai`、`aiprm-com`、`generrated-com`、`localbanana-io`、`prompt-noonshot-com`、
  `cloud-google-com`、`xingliu-ai`、`d-design-6`、`coding-qq-com`、`showmeai`、`aidaxue-com`、`lynote-ai`、`brilliant-org`、
  `coach-microsoft-com`、`komo-ai`、`studycorgi-com`、`wacuowang-com`、`writecream-com`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 14 个直连返回 200；`d.design` 返回 401，`aiprm.com`、`openart.ai`、`cloud.google.com`、
  `prompthero.com`、`writecream.com` 本轮直连失败，沿用 profile 既有官方来源，未编造；无跳过。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-26），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-26。
- 质检：新笔记 188–241 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿修正 3 处：localbanana 与 vectorizer-ai 撞句、writecream 与 smodin-io 撞句、xingliu 与 localbanana 批内同类句）；
  278 个精选工具正文均 ≥600 字且含自身名（去空白归一后比对）；`categories.json` 15 类 count 合计 1344 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 278/1344、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 28 个缺笔记，继续每批 20 条（收尾批）；优先 profile 较完整、名称干净者：
`marsx-dev`、`ai-app-builder`、`looka-com`、`yinshu-me`、`andisearch-com`、`dexa-ai`、`iask-ai`、`thinkany-ai`、`hellomiku-com`、`pangzhengboyin`、
`ai-google`、`agentgpt-reworkd-ai`、`ai-volcengine-com-2`、`moss-fastnlp-top`、`imagen-research-google`、`lamini-ai`、`ai-google-2`、`lamini-ai-2`、
`baai-ac-cn`、`ibiling-cn-4`、`aibiye`、`wenshusanyan-com`、`paperfake-cn`、`speedai`、`mmc-cc`、`xueshucha-youdao-com`、`xueshu-tuanxiang-com`、`aiseo-ai`。


---

## 四十八、第 229 批（2026-12-27）：编辑选型笔记续补 20 条（251 → 271）

**一、基线（以仓库 HEAD d7ae90f8 为准）**

- 起始 HEAD `d7ae90f8`（含 12-26 新闻 cron 与日常「精选 +1（monkeycode-ai-com）/ 工具库 +2」）。工具 **1346**、精选白名单 `curated_tools.json` **279** = `tools.xml` 279；
  教程 1232 全部 noindex（`tutorials` 白名单为空，`tutorials.xml` 不存在）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1346 == 工具总数。
- 已写笔记 251 条，剩余 28 个精选待补；可索引合计 **279 + 15 + 15 + 9 = 318**。依 docs 第三十八至四十七节口径：教程不新增、只补精选页「编辑选型笔记」，不碰 `news.json`。

**二、本批产出：编辑选型笔记 20 条（`curated_notes.json` 251 → 271，剩余 8 个精选待补）**

- 新增条目：`marsx-dev`、`ai-app-builder`、`looka-com`、`yinshu-me`、`andisearch-com`、`iask-ai`、`thinkany-ai`、`hellomiku-com`、`pangzhengboyin`、`ai-google`、
  `agentgpt-reworkd-ai`、`ai-volcengine-com-2`、`moss-fastnlp-top`、`imagen-research-google`、`lamini-ai-2`、`ibiling-cn-4`、`aibiye`、`wenshusanyan-com`、`paperfake-cn`、`speedai`。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。
- 官网可达性复核：20 个官网中 11 个直连返回 200；`lovable.dev`、`looka.com` 返回 403，`hellomiku.com` 证书过期，`moss.fastnlp.top`、`aibiye.com` 无解析，
  `lamini.ai` TLS 握手失败，`iask.ai`、`thinkany.ai`、`ai.google`、`agentgpt.reworkd.ai`、`ibiling.cn` 本轮直连超时（沿用既有官方来源，不编造）；无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-27），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-27。
- 质检：新笔记 171–198 字；红线词 0、金额 0；标签闭合 20/20；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（初稿修正 11 处与自身 profile/既有笔记撞句、5 条补足字数）；
  279 个精选工具正文均 ≥600 字且含自身名（去空白归一后比对）；`categories.json` 15 类 count 合计 1346 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 279/1346、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；推送后线上抽查与 robots 结果见自动化运行小结。

**四、下一批建议**

精选页余 8 个缺笔记（收尾批）：`dexa-ai`、`lamini-ai`、`ai-google-2`、`baai-ac-cn`、`mmc-cc`、`xueshucha-youdao-com`、`xueshu-tuanxiang-com`、`aiseo-ai`。

---

## 四十九、第 230 批（2026-12-28）：编辑选型笔记收尾 8 条（272 → 280，精选 280/280 全覆盖）

**一、基线（以仓库 HEAD b9004e16 为准）**

- 起始 HEAD `b9004e16`（含 12-27 新闻 cron 与日常「精选 +1（excelly-ai）/ 工具库 +2」）。工具 **1348**、精选白名单 `curated_tools.json` **280**；已写笔记 272 条，剩余 8 条为 12-27 记录的收尾清单。
- 教程 1232 全部 noindex（`tutorials` 白名单为空，`tutorials.xml` 不存在）；快讯 15 == `news.xml` 15；分类页 15、静态页 9；`categories.json` 15 类 count 合计 1348 == 工具总数。
- 可索引合计 **280 + 15 + 15 + 9 = 319**。本轮为收尾批，未新增索引页，只补齐最后 8 个精选工具的编辑选型笔记。

**二、本批产出：编辑选型笔记 8 条（`curated_notes.json` 272 → 280，剩余 0）**

- 新增条目：`dexa-ai`（SearchGPT）、`lamini-ai`（GPT-4）、`ai-google-2`（PaLM 2）、`baai-ac-cn`（BAAI智源研究院）、`mmc-cc`（茅茅虫）、`xueshucha-youdao-com`（学术猹）、`xueshu-tuanxiang-com`（团象学术）、`aiseo-ai`（AISEO）。
- 结构沿用「适合谁 / 需要注意 / 同类怎么选」三问；事实均取自各工具已有 `tool_profiles.json` 的官方来源，未新增未经核实的事实。8 条全部有既有官方资料来源可依，无跳过条目。
- 写入方式：追加进 `data/curated_notes.json`（`updated` 2026-12-28），并同步追加到 `data/tools.json` 对应工具正文末节「编辑选型笔记（2026-12）」、更新 `updatedAt` 为 2026-12-28。
- 质检：新笔记 187–211 字；红线词 0、金额 0；标签闭合 8/8；14 字滑窗（仅计 ≥8 汉字）跨文 0、批内 0（与既有笔记、自身 profile、教程正文比对）；280 个精选工具正文均 ≥600 字且含自身名；`categories.json` 15 类 count 合计 1348 == 工具总数，无需重算。

**三、自检**

- `node scripts/generate-sitemap.mjs`：tools.xml 收录 280/1348、tutorials.xml 收录 0/1232（文件不存在）、news.xml 15/15、categories.xml 15、static-pages.xml 9、sitemap-index 4 项。
- 未动 `news.json`；工作区干净；提交 `d31f7434`，push 成功（`b9004e16..d31f7434`）。
- 线上复核（代理 7897 返回 000，改用 node 直连；部署约 2 分钟生效）：8/8 个新补笔记页面 200、含「编辑选型笔记（2026-12）」与 2026-12-28、无 noindex、canonical 自指；`tools.xml` 200/280；`robots.txt` 200 且含 Sitemap 行并放行 GPTBot/ClaudeBot。

**四、下一批建议**

精选白名单 280 个工具的编辑选型笔记已全部覆盖（280/280）。后续批次随每日上新产生的精选新增项补笔记即可（每批按实际新增量，而非固定 20 条）；教程仍按 `tutorials` 白名单为空的口径保持 noindex，不新增。
