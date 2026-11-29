import { getCollection } from 'astro:content'

export async function getStaticPaths() {
  return [{ params: { lang: 'zh' } }, { params: { lang: 'en' } }]
}

export async function GET({ params, site }: { params: { lang: string }; site: URL | undefined }) {
  const lang = params.lang
  const posts = (await getCollection('blog', ({ id, data }) => !data.draft && id.startsWith(`${lang}/`)))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())

  const base = site ?? new URL('https://rushuangyan.github.io')
  const home = new URL(`/${lang}/`, base).href
  const channelTitle = lang === 'zh' ? '随笔 · 颜如霜' : 'Writing · Rushuang Yan'

  const items = posts
    .map((post) => {
      const slug = post.id.replace(`${lang}/`, '')
      const url = new URL(`/${lang}/blog/${slug}/`, base).href
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${home}</link>
    <description>${lang === 'zh' ? '颜如霜的随笔' : 'Writing by Rushuang Yan'}</description>
    <language>${lang === 'zh' ? 'zh-CN' : 'en'}</language>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}
