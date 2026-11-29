/** 站点与简历的结构化数据。改内容只改这个文件，不需要碰页面。 */

export interface Bilingual {
  zh: string
  en: string
}

export interface TimelineEntry {
  from: string
  to: string
  org: Bilingual
  unit?: Bilingual
  role: Bilingual
  detail?: Bilingual
}

export interface GrantItem {
  year: string
  text: Bilingual
}

export const profile = {
  name: { zh: '颜如霜', en: 'Rushuang Yan' } satisfies Bilingual,
  title: { zh: '博士后研究员', en: 'Postdoctoral Researcher' } satisfies Bilingual,
  affiliation: {
    zh: '同济大学 · 高绍荣院士 / 高亚威教授团队',
    en: 'Tongji University · Gao Lab',
  } satisfies Bilingual,
  email: 'yanrushuang@tongji.edu.cn',
  location: { zh: '上海，中国', en: 'Shanghai, China' } satisfies Bilingual,
  interests: {
    zh: ['生殖细胞发育与 RNA 调控', '早期胚胎发育与转座子调控', '微量组学与单细胞技术开发'],
    en: [
      'Germ cell development and RNA regulation',
      'Early embryo development and transposon control',
      'Low-input omics and single-cell technologies',
    ],
  },
  bio: {
    zh: [
      '颜如霜，同济大学博士后，现于高绍荣院士、高亚威教授团队，长期聚焦 RNA 调控在配子发生及早期胚胎发育中的功能研究。',
      '前期工作系统解析了精子发生中 NEXT 复合物成员 ZCCHC8 介导的 LINE1 转座子沉默新机制，并揭示了 NEXT 复合物缺失导致卵母细胞减数分裂阻滞的分子机制。在微量组学技术开发方面，参与绘制了早期胚胎发育的 m6A 动态图谱，开发了适配胚胎与单细胞的新生转录本检测技术 scTL-seq，并据此解析了小鼠胚胎发育中转座子介导基因组激活的新模型。代表性成果发表于 National Science Review、Nature Communications 等期刊。',
    ],
    en: [
      'Rushuang Yan is a postdoctoral researcher at Tongji University, working with Prof. Shaorong Gao and Prof. Yawei Gao on how RNA regulation shapes gametogenesis and early embryonic development.',
      'Her previous work dissected a new mechanism by which ZCCHC8, a core factor of the NEXT complex, silences LINE1 retrotransposons during spermatogenesis, and revealed how loss of the NEXT complex blocks oocyte meiotic progression. On the technology side, she contributed to mapping m6A dynamics during early embryogenesis and developed scTL-seq, a nascent-transcript sequencing method for embryos and single cells, which uncovered a retrotransposon-driven model of zygotic genome activation in mice. Her work has appeared in National Science Review and Nature Communications.',
    ],
  },
}

export const positions: TimelineEntry[] = [
  {
    from: '2025-07',
    to: '2028-06',
    org: { zh: '同济大学', en: 'Tongji University' },
    unit: { zh: '生物医学工程流动站', en: 'Biomedical Engineering Postdoctoral Station' },
    role: { zh: '博士后', en: 'Postdoctoral Researcher' },
  },
]

export const education: TimelineEntry[] = [
  {
    from: '2019-09',
    to: '2025-06',
    org: { zh: '同济大学', en: 'Tongji University' },
    unit: { zh: '生命科学与技术学院', en: 'School of Life Sciences and Technology' },
    role: { zh: '生物学 博士', en: 'PhD in Biology' },
  },
  {
    from: '2017-09',
    to: '2019-06',
    org: { zh: '同济大学', en: 'Tongji University' },
    unit: { zh: '生命科学与技术学院', en: 'School of Life Sciences and Technology' },
    role: { zh: '生物技术 学士（联合培养）', en: 'BSc in Biotechnology (joint program)' },
  },
  {
    from: '2015-09',
    to: '2017-06',
    org: { zh: '井冈山大学', en: 'Jinggangshan University' },
    unit: { zh: '生命科学学院', en: 'School of Life Sciences' },
    role: { zh: '生物技术 学士', en: 'BSc in Biotechnology' },
  },
]

export const grants: GrantItem[] = [
  {
    year: '2026',
    text: {
      zh: '国家自然科学基金青年项目（主持）',
      en: 'National Natural Science Foundation of China, Young Scientists Fund (PI)',
    },
  },
  {
    year: '2026',
    text: {
      zh: '中国博士后科学基金面上资助',
      en: 'China Postdoctoral Science Foundation, General Program',
    },
  },
  {
    year: '2025',
    text: {
      zh: '上海市“超级博士后”激励计划',
      en: 'Shanghai “Super Postdoc” Incentive Program',
    },
  },
]

export const links = [
  { label: 'GitHub', href: 'https://github.com/rushuangYan' },
  { label: { zh: '邮箱', en: 'Email' }, href: `mailto:${profile.email}` },
]
