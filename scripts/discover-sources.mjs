// 多源新工具发现（ai-bot 之外）：futuretools.io / ainav.cn / Hacker News Show HN
// 用法：
//   node scripts/discover-sources.mjs             # 抓取三源新候选 → 合并进 data/source_queue.json（去重）
//   node scripts/discover-sources.mjs --apply [--max N]   # 从队列取前 N（默认 1）个可入库候选，写入 tools.json（noindex）、下载 logo、重算分类计数
// 分类：自动规则；未命中写入 data/source_overrides.json（{"<domain>": ["<category>","<subcategory>"]}）后重跑 --apply
// ---------------------------------------------------------------------------
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const APPLY = process.argv.includes('--apply');
const MAX = (() => { const i = process.argv.indexOf('--max'); return i > 0 ? Math.max(1, parseInt(process.argv[i + 1]) || 1) : 1; })();
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36' };

const QUEUE = P('data', 'source_queue.json');
const STATE = P('data', 'source_seen.json');
const OVERRIDES = fs.existsSync(P('data', 'source_overrides.json')) ? JSON.parse(fs.readFileSync(P('data', 'source_overrides.json'), 'utf8')) : {};
const tools = JSON.parse(fs.readFileSync(P('data', 'tools.json'), 'utf8'));
const cats = JSON.parse(fs.readFileSync(P('data', 'categories.json'), 'utf8'));
const seen = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};
let queue = fs.existsSync(QUEUE) ? JSON.parse(fs.readFileSync(QUEUE, 'utf8')) : [];

const domOf = u => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };
const knownDomains = new Set(tools.flatMap(x => [domOf(x.url), (x.domain || '').toLowerCase()].filter(Boolean)));
const takenSlugs = new Set(tools.map(x => x.slug));

const RULES = [
  [/音视频转文字|转写|字幕|transcribe|scribe/i, ['ai-audio', 'ai-audio-edit']],
  [/配音|语音合成|tts|朗读|voice/i, ['ai-audio', 'ai-audio-tts']],
  [/音乐|歌曲|suno|编曲|music/i, ['ai-audio', 'ai-audio-music']],
  [/声音克隆|音色|换声/i, ['ai-audio', 'ai-audio-clone']],
  [/音频|声音|降噪|录音|audio/i, ['ai-audio', 'ai-audio-edit']],
  [/数字人|虚拟人|分身|digital human/i, ['ai-video', 'ai-video-digital-human']],
  [/视频|video|movie|剪辑|动画|animation/i, ['ai-video', 'ai-video-generation']],
  [/抠图|去背景|背景移除|background remov/i, ['ai-image', 'ai-image-background-remove']],
  [/消除|擦除|去水印/i, ['ai-image', 'ai-image-object-remove']],
  [/放大|超分|upscale|高清化/i, ['ai-image', 'ai-image-upscale']],
  [/商品图|电商图|产品图|模特图|product photo/i, ['ai-image', 'ai-image-product']],
  [/3d|三维|建模|mesh/i, ['ai-image', 'ai-image-3d']],
  [/室内设计|装修|效果图|interior/i, ['ai-image', 'ai-image-illustration']],
  [/logo|图标|icon|头像生成/i, ['ai-design', 'ai-design-logo']],
  [/海报|封面|banner/i, ['ai-design', 'ai-design-poster']],
  [/ui|ux|原型|界面|figma|wireframe|mockup/i, ['ai-design', 'ai-design-ui']],
  [/设计|插画|绘图|图像生成|绘画|图片|image generat|design/i, ['ai-design', 'ai-design-graphic']],
  [/ppt|演示|幻灯|slide|presentation/i, ['ai-office', 'ai-office-ppt']],
  [/excel|表格|公式|spreadsheet/i, ['ai-office', 'ai-office-excel']],
  [/会议|纪要|简历|面试|招聘|meeting|resume/i, ['ai-office', 'ai-office-meeting']],
  [/文档|知识库|笔记|办公|协作|notion|document/i, ['ai-office', 'ai-office-doc']],
  [/智能体|agent|工作流/i, ['ai-agent', 'ai-agent-framework']],
  [/自动化|浏览器操作|rpa|automation/i, ['ai-agent', 'ai-agent-automation']],
  [/编程|代码|coding|sdk|cli|developer|ide|编辑器|code review/i, ['ai-coding', 'ai-coding-generator']],
  [/论文|paper|学术|查重|降aigc|降重/i, ['ai-writing', 'ai-writing-paper']],
  [/小说|剧本|网文|续写|story/i, ['ai-writing', 'ai-writing-novel']],
  [/翻译|translate/i, ['ai-writing', 'ai-writing-translate']],
  [/营销|文案|小红书|种草|广告|copy|marketing/i, ['ai-writing', 'ai-writing-copy']],
  [/写作|撰写|创作平台|创作工具|写作助手|writing|writer/i, ['ai-writing', 'ai-writing-article']],
  [/学术搜索|科研检索|文献/i, ['ai-search', 'ai-search-academic']],
  [/搜索|search|research/i, ['ai-search', 'ai-search-engine']],
  [/大模型|训练|微调|推理|算力|gpu|llm|model/i, ['ai-platform', 'ai-platform-training']],
  [/api|接口|模型服务|部署|deploy/i, ['ai-platform', 'ai-platform-api']],
  [/开发平台|开发框架|开源.*平台|platform/i, ['ai-platform', 'ai-platform-deploy']],
  [/课程|学习|教育|助教|教学|培训|learn|course|educat/i, ['ai-learning', 'ai-learning-course']],
  [/检测|检测器|查ai率|aigc检测|detect/i, ['ai-detection', 'ai-detection-content']],
  [/提示词|prompt/i, ['ai-prompt', 'ai-prompt-library']],
  [/聊天|对话|陪聊|角色扮演|chat|chatbot|companion/i, ['ai-chat', 'ai-chat-general']],
];
const classify = text => { for (const [re, pair] of RULES) if (re.test(text)) return pair; return null; };

const TAG_WORDS = [
  ['视频生成', /视频生成|文生视频|视频创作|video/i], ['数字人', /数字人|虚拟人|分身/],
  ['配音', /配音|语音合成|tts/i], ['音乐生成', /音乐|歌曲|music/i], ['字幕', /字幕|转写|转文字/],
  ['图像生成', /图像生成|绘画|绘图|插画|image/i], ['抠图', /抠图|去背景|背景移除/],
  ['图片放大', /放大|超分|upscale/i], ['3D', /3d|三维/i], ['Logo生成', /logo/i],
  ['UI设计', /ui|ux|界面|原型/i], ['设计', /设计|design/i], ['海报', /海报|封面/],
  ['PPT', /ppt|演示|幻灯|slide/i], ['Excel', /excel|表格/i], ['会议纪要', /会议|纪要|meeting/i],
  ['简历', /简历|resume/i], ['面试', /面试|招聘|interview/i], ['文档', /文档|知识库|笔记|document/i],
  ['智能体', /智能体|agent/i], ['自动化', /自动化|工作流|automation/i], ['编程', /编程|代码|coding|developer/i],
  ['论文', /论文|学术|paper/i], ['小说', /小说|网文|story/i], ['翻译', /翻译|translate/i],
  ['文案', /文案|营销|种草|营销|copy|marketing/i], ['写作', /写作|撰写|writing|writer/i], ['搜索', /搜索|search/i],
  ['大模型', /大模型|llm|model/i], ['开源', /开源|open.?source/i], ['教育', /教育|课程|学习|learn|course/i],
  ['内容检测', /检测|查重|detect/i], ['提示词', /提示词|prompt/i], ['聊天', /聊天|对话|chat/i],
  ['商品图', /商品|电商图|产品图/], ['多语言', /多语言|本地化|locali/i],
];
const PRICE_CN = { free: '免费', freemium: '免费增值', paid: '付费' };

const cleanUrl = u => {
  try {
    const url = new URL(u);
    const track = /^(utm_|ref$|from$|fr$|spm$|hmsr|inviteCode|channelCode|channel$|share_code|source$|ch$|cg_click_id|cgv|utm$|cid$)/i;
    for (const k of [...url.searchParams.keys()]) if (track.test(k)) url.searchParams.delete(k);
    let s = url.toString();
    if (s.endsWith('?')) s = s.slice(0, -1);
    return s;
  } catch { return u; }
};
const cleanName = (raw) => {
  let t = String(raw || '').replace(/\s*\|\s*AI工具集\s*$/, '').replace(/\s*-\s*AI导航网官网\s*$/, '').trim();
  const nm = t.match(/^(.*?)\s+[-–—]\s+(.+)$/) || t.match(/^(.*?)\s+[-–—](.+)$/);
  if (nm) { const h = nm[1].trim(); if (h.length >= 2 && h.length <= 30) t = h; }
  return t.replace(/\s+/g, ' ').trim();
};
const RECENT_DAYS = 60;
const recentEnough = (d) => { if (!d) return true; const t = Date.parse(d); return isNaN(t) ? true : (Date.now() - t) <= RECENT_DAYS * 86400 * 1000; };
const meta = (html, p) => {
  let m = html.match(new RegExp('<meta[^>]+property="' + p + '"[^>]+content="([^"]*)"', 'i'));
  if (m) return m[1];
  m = html.match(new RegExp('<meta[^>]+content="([^"]*)"[^>]+property="' + p + '"', 'i'));
  return m ? m[1] : '';
};
const fetchText = async (u, opt = {}) => {
  const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(opt.timeout || 15000), ...opt });
  return opt.raw ? r : r.text();
};

// ── 各来源适配器：返回 [{source,key,name,desc,url,date}] ──
async function fromAinav() {
  const out = [];
  try {
    const xml = await fetchText('https://www.ainav.cn/sitemap.xml', { timeout: 20000 });
    const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
      .map(m => ({ loc: m[1], lastmod: m[2] })).filter(e => /\/sites\/\d+\.html$/.test(e.loc))
      .sort((a, b) => b.lastmod.localeCompare(a.lastmod)).slice(0, 25);
    for (const e of entries) {
      const key = 'ainav:' + (e.loc.match(/\/sites\/(\d+)\.html$/) || [])[1];
      const html = await fetchText(e.loc);
      const ogTitle = meta(html, 'og:title').replace(/\s*-\s*AI导航网官网\s*$/, '').trim();
      const ogDesc = meta(html, 'og:description').trim();
      const go = html.match(/class="site-go-url"[^>]*>\s*<a[^>]+href="(https?:\/\/[^"]+)"/) || html.match(/官网地址<\/h2>[\s\S]{0,260}?href="(https?:\/\/[^"]+)"/) || html.match(/<a[^>]+href="(https?:\/\/[^"]+)"[^>]+class="btn btn-arrow/);
      if (!ogTitle || !go) continue;
      const url0 = cleanUrl(go[1].replace(/&#038;/g, '&'));
      out.push({ source: 'ainav', key, name: cleanName(ogTitle), desc: ogDesc, url: url0, date: e.lastmod.slice(0, 10), id: key.split(':')[1] });
    }
  } catch (e) { console.log('ainav ERR', e.message); }
  return out;
}

async function fromFuturetools() {
  const out = [];
  try {
    const idx = await fetchText('https://futuretools.io/sitemap.xml', { timeout: 20000 });
    const subs = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(u => /tools-\d+\.xml/.test(u));
    let all = [];
    for (const s of subs) {
      const xml = await fetchText(s, { timeout: 20000 });
      const es = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(m => ({ loc: m[1], lastmod: m[2] }));
      all = all.concat(es);
    }
    all = all.filter(e => /\/tools\//.test(e.loc)).sort((a, b) => b.lastmod.localeCompare(a.lastmod)).slice(0, 20);
    for (const e of all) {
      const slug = e.loc.split('/tools/')[1];
      const key = 'ft:' + slug;
      let html;
      try { html = await fetchText(e.loc); } catch { continue; }
      const ogTitle = meta(html, 'og:title').replace(/^Future Tools\s*-\s*/i, '').trim();
      const ogDesc = meta(html, 'og:description').trim();
      let dest = '';
      try {
        const r = await fetchText('https://futuretools.io/go/' + slug, { raw: true, redirect: 'manual', timeout: 12000 });
        dest = r.headers.get('location') || '';
      } catch {}
      if (!dest) { const m = html.match(/href="(https?:\/\/[^"]+)"[^>]*>\s*(Visit|Visit website|Try it)/i); if (m) dest = m[1]; }
      if (!ogTitle || !dest) continue;
      out.push({ source: 'futuretools', key, name: cleanName(ogTitle), desc: ogDesc, url: cleanUrl(dest), date: e.lastmod.slice(0, 10) });
    }
  } catch (e) { console.log('futuretools ERR', e.message); }
  return out;
}

async function fromHn() {
  const out = [];
  try {
    const since = Math.floor(Date.now() / 1000) - 14 * 86400;
    const jr = await fetch(`https://hn.algolia.com/api/v1/search_by_date?query=AI&tags=show_hn&hitsPerPage=40&numericFilters=created_at_i>${since}`, { headers: UA, signal: AbortSignal.timeout(20000) });
    const j = await jr.json();
    for (const h of (j.hits || [])) {
      if (!h.url) continue;
      if (!/AI|LLM|GPT|agent|Copilot|Claude|Gemini|model|diffusion/i.test(h.title)) continue;
      const t = String(h.title).replace(/^Show HN:\s*/i, '');
      const parts = t.split(/\s+[–—-]\s+/);
      out.push({ source: 'hn', key: 'hn:' + h.objectID, name: cleanName((parts[0] || t).trim()), desc: (parts[1] || t).trim(), url: cleanUrl(h.url), date: (h.created_at || '').slice(0, 10) });
    }
  } catch (e) { console.log('hn ERR', e.message); }
  return out;
}

async function main() {
  const newCand = [...(await fromAinav()), ...(await fromFuturetools()), ...(await fromHn())];
  console.log('来源抓取:', newCand.length, '条候选（ainav / futuretools / hn）');

  const existingKeys = new Set(queue.map(q => q.key));
  const queueDomains = new Set(queue.map(q => q.domain).filter(Boolean));
  let pushed = 0;
  for (const c of newCand) {
    if (seen[c.key] || existingKeys.has(c.key)) continue;
    if (!recentEnough(c.date)) { seen[c.key] = 'old'; continue; }
    let u = c.url || '';
    if (/ainav\.cn|futuretools\.io/.test(u)) { seen[c.key] = 'selfref'; continue; }
    if (/cgref\.cn/.test(u)) { try { const rr = await fetch(u, { headers: UA, redirect: 'manual', signal: AbortSignal.timeout(10000) }); const loc = rr.headers.get('location') || ''; if (loc && !/cgref\.cn/.test(loc)) u = cleanUrl(loc); else { seen[c.key] = 'affiliate'; continue; } } catch { seen[c.key] = 'affiliate'; continue; } }
    c.url = u;
    const d = domOf(c.url);
    if (!d || knownDomains.has(d) || queueDomains.has(d)) { seen[c.key] = 'dup'; continue; }
    // 名称清洗与校验
    let name = String(c.name || '').replace(/\s+/g, ' ').trim();
    if (!name || name.length > 30 || name.includes(' | ') || name.includes('&#') || name.includes('--')) { seen[c.key] = 'badname'; continue; }
    const pair = OVERRIDES[d] || classify(name + ' ' + c.desc);
    const item = { ...c, domain: d, category: pair ? pair[0] : null, subcategory: pair ? pair[1] : null };
    queue.push(item); queueDomains.add(d); pushed++;
  }
  fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2) + '\n');
  fs.writeFileSync(STATE, JSON.stringify(seen, null, 2) + '\n');
  console.log('队列新增:', pushed, '| 队列总量:', queue.length, '| 未分类:', queue.filter(q => !q.category).length);

  const ready = queue.filter(q => q.category).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  console.log('可入库候选（前 10）:');
  ready.slice(0, 10).forEach(q => console.log('  ', q.source, '|', q.name.slice(0, 24), '|', q.domain, '|', q.category + '/' + q.subcategory, '|', q.date));
  if (!APPLY) { console.log('（试算，未写盘；--apply --max N 入库）'); return; }

  // 入库前 N
  const batch = queue.filter(q => q.category).sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).slice(0, MAX);
  if (!batch.length) { console.log('队列暂无可入库候选。'); return; }
  const cat = s => cats.find(c => c.slug === s);
  const entries = [];
  for (const q of batch) {
    const pair = [q.category, q.subcategory];
    const cj = cat(pair[0]); if (!cj) { console.log('skip bad category', q.name); continue; }
    const catName = cj.name, subName = cj.subcategories[pair[1]] || pair[1];
    let base = q.domain.replace(/\./g, '-'); let slug = base; let n = 2;
    while (takenSlugs.has(slug)) slug = base + '-' + (n++);
    takenSlugs.add(slug);
    const tags = [];
    for (const [tag, re] of TAG_WORDS) { if (tags.length >= 4) break; if (re.test(q.name + ' ' + q.desc) && !tags.includes(tag)) tags.push(tag); }
    if (!tags.length) tags.push(subName.replace(/^AI/, ''));
    let core = String(q.desc || '').split(/[。！？.!?]/)[0].trim();
    if (core.length > 70) core = core.slice(0, 68) + '…';
    if (!core) core = q.name + ' 提供 AI 驱动的能力';
    const pricing = 'freemium';
    const description = `属于${catName}·${subName}分类。${q.name}是一款${catName}领域的${PRICE_CN[pricing]}AI工具，${core}。支持${tags.join('、')}。`;
    const e = { slug, name: q.name, description, url: q.url, categories: [pair[0]], tags, featured: false, rating: 4, pricing, createdAt: q.date || new Date().toISOString().slice(0, 10), updatedAt: q.date || new Date().toISOString().slice(0, 10), subcategory: pair[1], logo: '/logos/' + slug + '.png', domain: q.domain, _src: q.source };
    entries.push({ e, q });
  }
  // 写 tools.json（去掉 _src）
  const toSave = entries.map(x => { const { _src, ...rest } = x.e; return rest; });
  tools.push(...toSave);
  const need = {};
  tools.forEach(x => { const k = (x.categories && x.categories[0]) || ''; if (k) need[k] = (need[k] || 0) + 1; });
  cats.forEach(c => { c.count = need[c.slug] || 0; });
  fs.writeFileSync(P('data', 'tools.json'), JSON.stringify(tools, null, 2) + '\n');
  fs.writeFileSync(P('data', 'categories.json'), JSON.stringify(cats, null, 2) + '\n');

  // logo：尝试官方 favicon.ico
  let logoOk = 0; const logoFail = [];
  for (const { e } of entries) {
    try {
      const r = await fetch('https://' + e.domain + '/favicon.ico', { signal: AbortSignal.timeout(15000) });
      const buf = Buffer.from(await r.arrayBuffer());
      if (r.status !== 200 || buf.length < 500 || buf.slice(0, 15).toString().includes('<')) throw new Error('bad');
      e.logo = '/logos/' + e.slug + '.ico';
      fs.writeFileSync(P('public' + e.logo), buf); logoOk++;
    } catch { logoFail.push(e.slug); }
  }
  // 回写 logo 路径（若改成 .ico）
  for (const { e } of entries) {
    const t = tools.find(x => x.slug === e.slug); if (t) t.logo = e.logo;
  }
  fs.writeFileSync(P('data', 'tools.json'), JSON.stringify(tools, null, 2) + '\n');

  // 从队列移除已入库并记 seen
  const doneKeys = new Set(entries.map(x => x.q.key));
  queue = queue.filter(q => !doneKeys.has(q.key));
  doneKeys.forEach(k => { seen[k] = 'applied:' + new Date().toISOString().slice(0, 10); });
  fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2) + '\n');
  fs.writeFileSync(STATE, JSON.stringify(seen, null, 2) + '\n');
  console.log('入库:', toSave.length, '| logo ok:', logoOk, '| logo fail:', logoFail.join(',') || '无');
  toSave.forEach(e => console.log('  + ', e.slug, '|', e.name, '|', e.categories[0] + '/' + e.subcategory));
  console.log('队列剩余:', queue.length);
}
main().catch(e => { console.error('FATAL', e); process.exit(1); });
