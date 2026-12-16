# AdSense 低价值内容整改执行记录（2026-12-16 · A+B）

> 依据 `_adsense_audit_2026-12-15.md` 的方案 A（收缩索引面）+ B（精选页补原创内容）执行。

## A. 收缩索引面（2,374 → 79 页）

### 1. 新增编辑精选白名单 `data/curated_tools.json`
- `tools`: 40 个工具 slug；`tutorials`: 空数组
- 只有白名单内 slug 允许被索引（仍须通过原创池 + 四条件校验）
- 判定规则 4 处同步修改：`lib/tools.ts`、`scripts/generate-sitemap.mjs`、`scripts/migrate-slugs.mjs`、`scripts/dedupe-tools.mjs`

### 2. 精选名单（40）
对话/大模型：chatgpt、claude、deepseek、kimi-com、doubao、qwen、yiyan-baidu-com、xinghuo-xfyun-cn、chatglm、yuanbao-paluai-com、perplexity、gemini
创作/图像视频音乐：jimeng、kling、midjourney、runwayml-com、suno、hailuoai-com、tongyi-aliyun-com、xmyeditor-com、canva-ai、canva-cn、gaoding-com
办公/效率：wps-ai、lingxi-wps-cn、coze、metaso、tingwu-aliyun-com、zhiwen-xfyun-cn、kimi-com-2、doubao-work、chat-baidu-com、promptpilot-volcengine-com、z-ai
编程：cursor、tongyi-lingma、copilot-microsoft-com、comate-baidu-com、pic-copilot、xiezuocat-com

同期把 7 条描述式长名改为产品真名（均校验正文含新名，四条件仍通过）：
canva-cn→Canva可画、copilot-microsoft-com→Microsoft Copilot、comate-baidu-com→文心快码、promptpilot-volcengine-com→PromptPilot、z-ai→Z.ai、lingxi-wps-cn→灵犀、hailuoai-com→海螺视频

### 3. 教程整批退出索引
- `tutorials.xml` 为空 → 自动删除并移出 `sitemap-index.xml`
- `/tutorials` 列表页加 `noindex,follow`，从静态 sitemap 与左侧导航移除
- 其余 1,279 条未入选工具页：可访问，但 `noindex,follow`、不在 sitemap、不进分类页列表

### 4. 分类页 / 首页 / 站点定位
- 分类页只列各分类的精选工具（`getIndexableTools().filter(...)`），标题/描述改为「工具精选（N 款）」口径
- 首页重写为编辑策划风：Hero → 编辑精选 40 款 → 每日 AI 快讯 → 按分类浏览（显示「精选 N 款」）→ 我们如何整理内容 → FAQ
- 左侧栏去掉教程入口、分类计数改为精选数；页脚去掉「已收录 1200+ 款」宣称
- **清理不实表述**（原文宣称「亲自测试 / 真实使用体验 / 真实评测」但实际无实测）→ 统一改为「基于官网与官方文档整理分析，标注来源与更新日期」，涉及：首页、分类页、工具页脚注与 metadata、关于页、编辑政策页、layout metadata、StructuredData

## B. 精选页补「编辑选型笔记」

- 新增 `data/curated_notes.json`（40 条，71–153 字/条，三问结构：适合谁 / 需要注意 / 同类怎么选）
- 通过合并脚本追加为每篇正文的最后一个章节「编辑选型笔记（2026-12）」，并更新 `updatedAt` 为 2026-12-16
- 内容仅为基于官方公开资料的编辑判断，不包含未验证的价格、数据或「实测」结论

## 执行后自洽校验

| 项 | 值 |
|---|---|
| tools.xml | 40 |
| categories.xml | 15 |
| news.xml | 15 |
| static-pages.xml | 9（已去 /tutorials） |
| tutorials.xml | 已删除（从 sitemap-index 移除） |
| sitemap-index | tools / categories / static-pages / news |
| 合计可索引 | **79**（原 2,374） |
| 非白名单工具页 / 全部教程页 | noindex,follow，可访问，不进 sitemap |

## 后续（方案 B 深化 / 可选）
- 为 40 篇精选补：真实对比表、价格核实、截图、上手步骤（须核实后写，禁止编造）
- 完成后再到 AdSense 后台提交「重新审核」（此前不要重复提交）
