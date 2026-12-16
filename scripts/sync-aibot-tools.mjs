// ai-bot.cn 新收录工具增量同步 (Node fetch 直连，无需代理)
// 用法：
//   node scripts/sync-aibot-tools.mjs            # 试算：列出候选并写 data/aibot_pending.json
//   node scripts/sync-aibot-tools.mjs --apply    # 入库：按分类（自动/人工覆盖）追加 tools.json、下载 logo、更新分类计数与同步水位
// 人工分类覆盖：在 data/aibot_overrides.json 写 { "<id>": ["<categorySlug>", "<subcategoryKey>"] }
// ---------------------------------------------------------------------------
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const APPLY = process.argv.includes('--apply');

const STATE_PATH = P('data', 'aibot_sync.json');
const state = fs.existsSync(STATE_PATH) ? JSON.parse(fs.readFileSync(STATE_PATH, 'utf8')) : { lastMaxId: 0 };
const lastMaxId = Number(state.lastMaxId || 0);

const tools = JSON.parse(fs.readFileSync(P('data', 'tools.json'), 'utf8'));
const cats = JSON.parse(fs.readFileSync(P('data', 'categories.json'), 'utf8'));
const overrides = fs.existsSync(P('data', 'aibot_overrides.json'))
  ? JSON.parse(fs.readFileSync(P('data', 'aibot_overrides.json'), 'utf8'))
  : {};

const domOf = u => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };
const knownDomains = new Set(tools.flatMap(x => [domOf(x.url), (x.domain || '').toLowerCase()].filter(Boolean)));
const takenSlugs = new Set(tools.map(x => x.slug));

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

const RULES = [
  [/音视频转文字|转写|字幕|transcribe|scribe/i, ['ai-audio', 'ai-audio-edit']],
  [/配音|语音合成|tts|朗读/i, ['ai-audio', 'ai-audio-tts']],
  [/音乐|歌曲|suno|编曲/i, ['ai-audio', 'ai-audio-music']],
  [/声音克隆|音色|换声/i, ['ai-audio', 'ai-audio-clone']],
  [/音频|声音|降噪|录音/i, ['ai-audio', 'ai-audio-edit']],
  [/数字人|虚拟人|分身|digital human/i, ['ai-video', 'ai-video-digital-human']],
  [/视频|video|mv|剪辑|动画/i, ['ai-video', 'ai-video-generation']],
  [/抠图|去背景|背景移除|background/i, ['ai-image', 'ai-image-background-remove']],
  [/消除|擦除|去水印|object remove/i, ['ai-image', 'ai-image-object-remove']],
  [/放大|超分|upscale|高清化|修复老照片/i, ['ai-image', 'ai-image-upscale']],
  [/商品图|电商图|产品图|模特图/i, ['ai-image', 'ai-image-product']],
  [/3d|三维|建模|mesh/i, ['ai-image', 'ai-image-3d']],
  [/室内设计|装修|效果图/i, ['ai-image', 'ai-image-illustration']],
  [/logo|图标|icon|头像生成|品牌色/i, ['ai-design', 'ai-design-logo']],
  [/海报|封面|banner|传单/i, ['ai-design', 'ai-design-poster']],
  [/ui|ux|原型|界面|figma|设计稿/i, ['ai-design', 'ai-design-ui']],
  [/设计|插画|绘图|图像生成|绘画|图片/i, ['ai-design', 'ai-design-graphic']],
  [/ppt|演示|幻灯/i, ['ai-office', 'ai-office-ppt']],
  [/excel|表格|公式|spreadsheet/i, ['ai-office', 'ai-office-excel']],
  [/会议|纪要|简历|面试|招聘|面试官|人才/i, ['ai-office', 'ai-office-meeting']],
  [/文档|知识库|笔记|办公|协作|工作台/i, ['ai-office', 'ai-office-doc']],
  [/智能体|agent|自动化工作流|工作流/i, ['ai-agent', 'ai-agent-framework']],
  [/自动化|浏览器操作|rpa|技能文件/i, ['ai-agent', 'ai-agent-automation']],
  [/编程|代码|coding|sdk|cli|开发者工具|配置管理/i, ['ai-coding', 'ai-coding-generator']],
  [/ide|编辑器|code review|代码检查/i, ['ai-coding', 'ai-coding-ide']],
  [/论文|paper|学术|查重|降aigc|降重/i, ['ai-writing', 'ai-writing-paper']],
  [/小说|剧本|网文|续写/i, ['ai-writing', 'ai-writing-novel']],
  [/翻译|translate/i, ['ai-writing', 'ai-writing-translate']],
  [/营销|文案|小红书|种草|广告/i, ['ai-writing', 'ai-writing-copy']],
  [/写作|撰写|创作平台|创作工具|写作助手/i, ['ai-writing', 'ai-writing-article']],
  [/学术搜索|科研检索|文献/i, ['ai-search', 'ai-search-academic']],
  [/搜索|search/i, ['ai-search', 'ai-search-engine']],
  [/大模型|训练|微调|推理|算力|gpu/i, ['ai-platform', 'ai-platform-training']],
  [/api|接口|模型服务|部署/i, ['ai-platform', 'ai-platform-api']],
  [/开发平台|开发框架|开源.*平台/i, ['ai-platform', 'ai-platform-deploy']],
  [/课程|学习|教育|助教|教学|培训/i, ['ai-learning', 'ai-learning-course']],
  [/辅导|答疑|家教/i, ['ai-learning', 'ai-learning-tutor']],
  [/检测|检测器|查ai率|aigc检测/i, ['ai-detection', 'ai-detection-content']],
  [/提示词|prompt|指令/i, ['ai-prompt', 'ai-prompt-library']],
  [/聊天|对话|陪聊|角色扮演|虚拟交友/i, ['ai-chat', 'ai-chat-general']],
];
const classifyAuto = text => { for (const [re, pair] of RULES) if (re.test(text)) return pair; return null; };

const TAG_WORDS = [
  ['视频生成', /视频生成|文生视频|视频创作/], ['数字人', /数字人|虚拟人|分身/],
  ['配音', /配音|语音合成|tts/i], ['音乐生成', /音乐|歌曲/], ['字幕', /字幕|转写|转文字/],
  ['图像生成', /图像生成|绘画|绘图|插画/], ['抠图', /抠图|去背景|背景移除/],
  ['图片放大', /放大|超分|upscale/i], ['3D', /3d|三维/i], ['Logo生成', /logo/i],
  ['UI设计', /ui|ux|界面|原型/i], ['设计', /设计/], ['海报', /海报|封面/],
  ['PPT', /ppt|演示|幻灯/i], ['Excel', /excel|表格/i], ['会议纪要', /会议|纪要/],
  ['简历', /简历/], ['面试', /面试|招聘/], ['文档', /文档|知识库|笔记/],
  ['智能体', /智能体|agent/i], ['自动化', /自动化|工作流/], ['编程', /编程|代码|coding/i],
  ['论文', /论文|学术/], ['小说', /小说|网文/], ['翻译', /翻译|translate/i],
  ['文案', /文案|营销|种草|小红书/], ['写作', /写作|撰写/], ['搜索', /搜索|search/i],
  ['大模型', /大模型|llm/i], ['开源', /开源/], ['教育', /教育|课程|学习|助教/],
  ['内容检测', /检测|查重|降aigc/i], ['提示词', /提示词|prompt/i], ['聊天', /聊天|对话/],
  ['商品图', /商品|电商图|产品图/], ['多语言', /多语言|本地化/], ['低代码', /低代码|无代码/i],
];
const PRICE_CN = { free: '免费', freemium: '免费增值', paid: '付费' };

const meta = (html, p) => {
  let m = html.match(new RegExp('<meta[^>]+property="' + p + '"[^>]+content="([^"]*)"'));
  if (m) return m[1];
  m = html.match(new RegExp('<meta[^>]+content="([^"]*)"[^>]+property="' + p + '"'));
  return m ? m[1] : '';
};

function parsePage(html) {
  const title = meta(html, 'og:title');
  const desc = meta(html, 'og:description');
  const img = meta(html, 'og:image');
  let site = '';
  let m = html.match(/<a href="(https?:\/\/[^"]+)" title="[^"]*" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-arrow/);
  if (!m) m = html.match(/官网地址[^>]*<a[^>]+href="(https?:\/\/[^"]+)"/i);
  if (m) site = m[1].replace(/&amp;/g, '&');
  let pricing = 'freemium';
  const bm = html.match(/loadcountry"[^>]*>(?:<[^>]+>)*\s*([^<]+?)\s*<\/div>/);
  if (bm) {
    const v = bm[1];
    if (/免费开源/.test(v)) pricing = 'free';
    else if (/免费增值/.test(v)) pricing = 'freemium';
    else if (/免费试用|免费内测/.test(v)) pricing = 'freemium';
    else if (/^免费$/.test(v.trim())) pricing = 'free';
    else if (/收费|付费|按量|订阅/.test(v)) pricing = 'paid';
  }
  const dm = html.match(/(\d{4}-\d{2}-\d{2})/);
  return { title, desc, img, site, pricing, date: dm ? dm[1] : new Date().toISOString().slice(0, 10) };
}

async function main() {
  const r = await fetch('https://ai-bot.cn/sitemap.xml', { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error('sitemap http ' + r.status);
  const xml = await r.text();
  const sites = [...xml.matchAll(/\/sites\/(\d+)\.html/g)].map(m => +m[1]);
  const maxId = Math.max(...sites);
  const cand = [...new Set(sites)].filter(id => id > lastMaxId).sort((a, b) => a - b);
  console.log('水位:', lastMaxId, '| sitemap 最大:', maxId, '| 新候选:', cand.length);
  if (!cand.length) { console.log('无新工具。'); return; }

  const out = [];
  for (const id of cand) {
    let html;
    try {
      const res = await fetch(`https://ai-bot.cn/sites/${id}.html`, { signal: AbortSignal.timeout(25000) });
      html = await res.text();
    } catch (e) { console.log('  skip', id, '(fetch fail)'); continue; }
    if (!html || html.length < 5000) { console.log('  skip', id, '(页面过小)'); continue; }
    const p = parsePage(html);
    const site = cleanUrl(p.site);
    const d = domOf(site);
    if (!site || !d) { console.log('  skip', id, '(无官网URL)'); continue; }
    if (knownDomains.has(d)) { console.log('  skip', id, '(已在库 ' + d + ')'); continue; }

    let t = p.title.replace(/\s*\|\s*AI工具集\s*$/, '').trim();
    let name = t;
    const nm = t.match(/^(.*?)\s+[-–]\s+(.+)$/) || t.match(/^(.*?)\s+[-–](.+)$/);
    if (nm) { const head = nm[1].trim(); if (head.length >= 2 && head.length <= 30) name = head; }
    name = name.replace(/\s+/g, ' ').trim();
    if (!name || name.length > 30) { console.log('  skip', id, '(名称异常:', name.slice(0, 20) + ')'); continue; }

    const pair = overrides[id] || classifyAuto(p.title + ' ' + p.desc);
    if (!pair) {
      out.push({ id, slug: null, name, url: site, domain: d, title: p.title, desc: p.desc, pricing: p.pricing, date: p.date, img: p.img, needClassification: true });
      console.log('  ? ', id, '|', name, '|', site, '| 需人工分类:', (p.desc || '').slice(0, 50));
      continue;
    }
    const [category, subcategory] = pair;
    const cat = cats.find(x => x.slug === category);
    const catName = cat ? cat.name : category;
    const subName = cat ? (cat.subcategories[subcategory] || subcategory) : subcategory;
    let base = d.replace(/\./g, '-'); let slug = base; let n = 2;
    while (takenSlugs.has(slug)) slug = base + '-' + (n++);
    takenSlugs.add(slug);
    const tags = [];
    for (const [tag, re] of TAG_WORDS) { if (tags.length >= 4) break; if ((re.test(p.title) || re.test(p.desc)) && !tags.includes(tag)) tags.push(tag); }
    if (!tags.length) tags.push(subName.replace(/^AI/, ''));
    let core = (p.desc || '').split(/[。！？]/)[0].trim();
    if (core.length > 70) core = core.slice(0, 68) + '…';
    if (!core) core = name + '提供AI驱动的能力';
    const description = `属于${catName}·${subName}分类。${name}是一款${catName}领域的${PRICE_CN[p.pricing]}AI工具，${core}。支持${tags.join('、')}。`;
    const extM = (p.img || '').match(/\.(png|jpe?g|webp|gif)(\?|$)/i);
    const ext = extM ? extM[1].toLowerCase().replace('jpeg', 'jpg') : 'png';
    out.push({
      id, slug, name, description, url: site, categories: [category], tags, featured: false, rating: 4,
      pricing: p.pricing, createdAt: p.date, updatedAt: p.date, subcategory, logo: '/logos/' + slug + '.' + ext, domain: d, logoSrc: p.img,
    });
    console.log('  + ', id, '|', name, '|', slug, '|', category + '/' + subcategory, '|', p.pricing);
  }

  const ready = out.filter(x => !x.needClassification);
  const pending = out.filter(x => x.needClassification);
  if (pending.length) {
    fs.writeFileSync(P('data', 'aibot_pending.json'), JSON.stringify(pending, null, 2) + '\n');
    console.log('待分类候选已写入 data/aibot_pending.json（在 data/aibot_overrides.json 补分类后重跑 --apply）');
  }
  if (!APPLY) { console.log('试算完成：可入库', ready.length, '| 待分类', pending.length); return; }

  // 入库
  if (ready.length) {
    const entries = ready.map(({ logoSrc, id, ...e }) => e);
    tools.push(...entries);
    // 重算分类 count
    const need = {};
    tools.forEach(x => { const k = (x.categories && x.categories[0]) || ''; if (k) need[k] = (need[k] || 0) + 1; });
    cats.forEach(cj => { cj.count = need[cj.slug] || 0; });
    // 下载 logo
    let ok = 0; const fail = [];
    for (const r of ready) {
      let done = false;
      try {
        if (!r.logoSrc) throw new Error('no src');
        const res = await fetch(r.logoSrc, { signal: AbortSignal.timeout(25000) });
        const buf = Buffer.from(await res.arrayBuffer());
        if (res.status !== 200 || buf.length < 500 || buf.slice(0, 15).toString().includes('<')) throw new Error('bad image');
        fs.writeFileSync(P('public' + r.logo), buf); ok++; done = true;
      } catch (e1) {
        try {
          const res = await fetch('https://' + r.domain + '/favicon.ico', { signal: AbortSignal.timeout(20000) });
          const buf = Buffer.from(await res.arrayBuffer());
          if (res.status !== 200 || buf.length < 500 || buf.slice(0, 15).toString().includes('<')) throw new Error('bad favicon');
          r.logo = '/logos/' + r.slug + '.ico';
          fs.writeFileSync(P('public' + r.logo), buf); ok++; done = true;
        } catch { fail.push(r.slug); }
      }
      if (done === false) { /* fail already recorded */ }
      // 若 logo 扩展名改为 .ico，回写 tools 中该条
      const e = entries.find(x => x.slug === r.slug); if (e && r.logo !== e.logo) e.logo = r.logo;
    }
    fs.writeFileSync(P('data', 'tools.json'), JSON.stringify(tools, null, 2) + '\n');
    fs.writeFileSync(P('data', 'categories.json'), JSON.stringify(cats, null, 2) + '\n');
    console.log('入库:', entries.length, '| logo ok:', ok, '| logo fail:', fail.join(',') || '无');
  }
  state.lastMaxId = maxId; state.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + '\n');
  console.log('水位更新为', maxId, '（待分类', pending.length, '条未入库）');
}

main().catch(e => { console.error('FATAL', e); process.exit(1); });
