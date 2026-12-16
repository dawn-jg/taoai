// components/StructuredData.tsx
// 统一 JSON-LD 结构化数据组件，覆盖 Organization / WebSite / BreadcrumbList

import { EditorialItem } from '@/types';

// ─── Site-wide: Organization + WebSite + SearchAction ───
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TaoAI',
    url: 'https://taoai365.com',
    description: '编辑精选的 AI 工具导航与选型参考站：整理官方资料、适用场景与同类对比，标注来源与更新时间。',
    foundingDate: '2026-05',
    email: 'admin@taoai365.com',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'admin@taoai365.com',
      contactType: 'customer service',
      availableLanguage: ['zh-CN'],
    },
    sameAs: [],
    logo: 'https://taoai365.com/favicon.svg',
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function WebSiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TaoAI',
    url: 'https://taoai365.com',
    description: '编辑精选的 AI 工具导航与选型参考站',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://taoai365.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ─── BreadcrumbList ───
export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ─── Tool detail: SoftwareApplication ───
export function ToolSchema({ tool, editorial }: { tool: any; editorial?: EditorialItem }) {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    url: tool.url,
    applicationCategory: 'AIApplication',
    operatingSystem: 'Web',
    dateModified: tool.updatedAt || tool.createdAt || undefined,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
    },
  };

  // 注意：不输出 aggregateRating —— 工具评分来自站内抓取/编辑评估，非真实用户评分聚合，
  // 虚构 AggregateRating 是 Google manual action 级风险（见 recheck 报告遗留 4）。
  // 有编辑部评测的工具通过下方的 Review 结构化输出真实编辑评分。
  if (editorial) {
    schema.review = {
      '@type': 'Review',
      author: { '@type': 'Organization', name: editorial.author },
      publisher: { '@type': 'Organization', name: 'TaoAI', url: 'https://taoai365.com' },
      datePublished: editorial.date,
      dateModified: editorial.date,
      url: `https://taoai365.com/editorial-policy`,
      reviewBody: editorial.summary,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: editorial.rating,
        bestRating: '5',
        worstRating: '1',
      },
    };
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ─── Article (News / Tutorial) ───
export function ArticleSchema({ title, description, date, author, url }: { title: string; description: string; date: string; author: string; url: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    author: { '@type': 'Organization', name: author, url: 'https://taoai365.com/about#editorial-team' },
    publisher: { '@type': 'Organization', name: 'TaoAI', logo: { '@type': 'ImageObject', url: 'https://taoai365.com/favicon.svg' } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ─── ItemList (首页推荐位 / 分类页工具列表 —— 导航站最重要的 SERP 形态优化) ───
export function ItemListSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// ─── FAQPage (for tutorial detail pages with Q&A structure) ───
export function FAQSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
