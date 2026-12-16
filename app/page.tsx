import Link from 'next/link';
import { getCuratedTools, getCategories, getLatestNews } from '@/lib/tools';
import ToolCard from '@/components/ToolCard';
import { ItemListSchema, FAQSchema } from '@/components/StructuredData';

const FAQ_ITEMS = [
  {
    question: 'TaoAI 是什么？',
    answer: 'TaoAI 是一个编辑精选的 AI 工具导航与选型参考站：我们逐款整理官方资料、标注来源与适用场景，并持续跟进每日 AI 产品动态，帮你判断哪款工具值得试。',
  },
  {
    question: 'TaoAI 的内容是怎么来的？',
    answer: '每篇工具资料都基于该产品官网与官方文档整理，并附上来源链接与更新时间；我们不做「未使用却写体验」的评测，也不会编造功能、价格或数据。完整原则见编辑政策页面。',
  },
  {
    question: 'TaoAI 免费吗？',
    answer: 'TaoAI 对用户完全免费。我们通过展示广告维持运营，广告不影响内容立场。',
  },
  {
    question: '如何提交我的 AI 工具？',
    answer: '可通过 TaoAI 联系页面提交工具收录申请，审核后会尽快回复。',
  },
];

export default function HomePage() {
  const curatedTools = getCuratedTools();
  const categories = getCategories();
  const latestNews = getLatestNews(4);
  const curatedByCat = categories.map(c => ({
    ...c,
    curatedCount: curatedTools.filter(t => (t.categories || []).includes(c.slug)).length,
  }));

  const itemListItems = curatedTools.slice(0, 20).map(t => ({
    name: t.name,
    url: `https://taoai365.com/tools/${t.slug}`,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 space-y-10">
      <ItemListSchema items={itemListItems} />
      <FAQSchema faqs={FAQ_ITEMS} />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white">
        <h1 className="text-2xl font-bold mb-2">TaoAI · 编辑精选的 AI 工具导航</h1>
        <p className="text-blue-100 text-sm leading-relaxed mb-2">
          不追求收录数量，只认真做好一件事：把值得一用的 AI 工具讲清楚。
          首期我们精选了 <strong>{curatedTools.length}</strong> 款工具——逐款整理官方资料、适用场景与同类对比，
          并标注来源与更新日期，帮你判断它是否适合你。
        </p>
        <p className="text-blue-200 text-xs leading-relaxed mb-4">
          内容基于官网与公开资料整理分析，不虚构功能、价格或使用体验；详见
          <Link href="/editorial-policy" className="underline hover:text-white"> 编辑政策</Link>。
        </p>
        <div className="flex flex-wrap gap-2">
          {curatedByCat.filter(c => c.curatedCount > 0).slice(0, 8).map(c => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors">
              {c.icon} {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Curated tools */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">编辑精选 · {curatedTools.length} 款工具</h2>
            <p className="text-xs text-gray-500 mt-1">我们持续维护的推荐清单，按对话、创作、办公、编程等场景逐款整理。</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {curatedTools.slice(0, 48).map(t => <ToolCard key={t.slug} tool={t} />)}
          {curatedTools.length > 48 && (
            <p className="col-span-full text-xs text-gray-400 pt-1">以上为首页展示的 48 款，完整 {curatedTools.length} 款精选请按下方分类查看。</p>
          )}
        </div>
      </section>

      {/* Latest News */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">每日 AI 快讯</h2>
            <p className="text-xs text-gray-500 mt-1">每天挑选真实的 AI 产品与行业动态，附编辑视角的选型提示。</p>
          </div>
          <Link href="/news" className="text-xs text-blue-600 hover:underline">更多 →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {latestNews.map(item => (
            <Link key={item.slug} href={`/news/${item.slug}`} className="block bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <h3 className="text-sm font-medium text-gray-900 mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-2">{item.summary}</p>
              <span className="text-[10px] text-gray-400 mt-2 block">{item.date}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">按分类浏览</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-3">
          {curatedByCat.map(c => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="block bg-white rounded-lg border border-gray-200 p-4 text-center hover:shadow-md hover:border-blue-200 transition-all">
              <span className="text-2xl block mb-1">{c.icon}</span>
              <span className="text-xs font-medium text-gray-700">{c.name}</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">{c.curatedCount > 0 ? `精选 ${c.curatedCount} 款` : '—'}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-4">我们如何整理内容</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="text-2xl mb-2">📖</div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">只写查得到的</h3>
            <p className="text-xs text-gray-500 leading-relaxed">每款工具的功能、价格模式与使用方式，都来自官网与官方文档；页面附来源链接与更新日期，不编造、不夸大。</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="text-2xl mb-2">🧭</div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">给出选型判断</h3>
            <p className="text-xs text-gray-500 leading-relaxed">除了「是什么」，我们更关心「适合谁、不适合谁、同类怎么选」——把判断的依据摆在明面上，由你自己决定。</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-100">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">精选而非堆量</h3>
            <p className="text-xs text-gray-500 leading-relaxed">首页只展示经编辑筛选的 {curatedTools.length} 款工具，宁缺毋滥；榜单与资料随产品变化持续更新。</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">关于 TaoAI 的常见问题</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {FAQ_ITEMS.map((f, i) => (
            <div key={i}>
              <h3 className="text-sm font-semibold text-gray-900 mb-1.5">{f.question}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
