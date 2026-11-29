export const locales = ['zh', 'en'] as const
export type Lang = (typeof locales)[number]

export const ui = {
  zh: {
    htmlLang: 'zh-CN',
    nav: { home: '首页', cv: '简历', publications: '论文', blog: '随笔' },
    siteTitle: '颜如霜 · 个人学术主页',
    siteDescription: '颜如霜，同济大学博士后，研究生殖细胞发育、早期胚胎发育与 RNA 调控。',
    sections: {
      research: '研究兴趣',
      selected: '代表性论文',
      recent: '最近随笔',
      allPublications: '论文',
      positions: '工作经历',
      education: '教育经历',
      grants: '基金与荣誉',
      contact: '联系方式',
      about: '个人简介',
    },
    labels: {
      if: '影响因子',
      coFirst: '共同第一作者',
      doi: 'DOI',
      journal: '期刊',
      print: '打印 / 存为 PDF',
      back: '返回',
      allPosts: '全部随笔',
      readMore: '阅读全文',
      noPosts: '还没有文章。',
      updated: '更新于',
      years: '年',
      email: '邮箱',
      author: '作者',
      language: '语言',
    },
    footer: {
      built: '本站使用 Astro 构建，托管于 GitHub Pages',
      source: '源码',
      rss: 'RSS 订阅',
    },
    skip: '跳到正文',
  },
  en: {
    htmlLang: 'en',
    nav: { home: 'Home', cv: 'CV', publications: 'Publications', blog: 'Writing' },
    siteTitle: 'Rushuang Yan · Academic Website',
    siteDescription:
      'Rushuang Yan, postdoctoral researcher at Tongji University, working on germ cell development, early embryogenesis and RNA regulation.',
    sections: {
      research: 'Research interests',
      selected: 'Selected publications',
      recent: 'Recent writing',
      allPublications: 'Publications',
      positions: 'Positions',
      education: 'Education',
      grants: 'Grants & honors',
      contact: 'Contact',
      about: 'About',
    },
    labels: {
      if: 'Impact factor',
      coFirst: 'Co-first author',
      doi: 'DOI',
      journal: 'Journal',
      print: 'Print / Save as PDF',
      back: 'Back',
      allPosts: 'All writing',
      readMore: 'Read more',
      noPosts: 'No posts yet.',
      updated: 'Updated',
      years: '',
      email: 'Email',
      author: 'Author',
      language: 'Language',
    },
    footer: {
      built: 'Built with Astro and hosted on GitHub Pages',
      source: 'Source',
      rss: 'RSS feed',
    },
    skip: 'Skip to content',
  },
} as const

export function isLang(value: string | undefined): value is Lang {
  return value === 'zh' || value === 'en'
}
