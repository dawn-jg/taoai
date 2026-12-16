import type { Metadata } from 'next';
import './globals.css';
import LeftSidebar from '@/components/LeftSidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { OrganizationSchema, WebSiteSchema } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'TaoAI - AI工具导航 | 发现最好用的AI工具',
  description: 'TaoAI 是编辑精选的 AI 工具导航与选型参考站：逐款整理官方资料、适用场景与同类对比，标注来源与更新时间，并每日更新 AI 快讯。',
  keywords: 'AI工具,AI导航,TaoAI,AI对话,AI写作,AI绘画,AI视频,AI编程,AI设计,AI办公,DeepSeek,豆包,Kimi,通义千问,AI工具推荐',
  openGraph: {
    title: 'TaoAI - AI工具导航 | 发现最好用的AI工具',
    description: 'TaoAI 是编辑精选的 AI 工具导航与选型参考站，逐款整理官方资料与选型建议。',
    type: 'website',
    locale: 'zh_CN',
    siteName: 'TaoAI',
    images: [{ url: 'https://taoai365.com/og-image.png', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://taoai365.com'),
  // 相对 canonical：在 Next.js 中解析为「当前页面自身地址」，
  // 各动态路由再用 generateMetadata 覆盖为绝对地址。
  alternates: { canonical: './', languages: { 'zh-CN': './' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <script charSet="UTF-8" id="LA_COLLECT" src="//sdk.51.la/js-sdk-pro.min.js" />
        <script>{`LA.init({id:"LCklhM4QMEncFfxL",ck:"LCklhM4QMEncFfxL"})`}</script>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7487473818971469" crossOrigin="anonymous" />
        <OrganizationSchema />
        <WebSiteSchema />
      </head>
      <body className="min-h-full flex">
        <LeftSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <main className="flex-1 bg-gray-50">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
