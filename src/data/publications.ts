/** 论文数据。DOI 与卷期页码已由 Crossref 核对（2026-11-29）。 */

export interface Publication {
  id: string
  year: number
  title: string
  authors: string[]
  journal: string
  volume?: string
  issue?: string
  pages?: string
  doi: string
  impactFactor?: number
  /** 作者列表里需要加粗标注的人 */
  highlight: string
  /** 共同第一作者（按署名顺序） */
  coFirst?: string[]
  /** 开放获取协议；null 表示不可公开托管出版社版 PDF */
  license?: 'CC BY 4.0' | 'CC BY-NC-ND 4.0' | null
  /** 亲笔标注的备注，例如“共同第一作者” */
  note?: { zh: string; en: string }
  /** 论文机制图（public/images/figures 下） */
  figure?: string
  figureAlt?: { zh: string; en: string }
}

export const publications: Publication[] = [
  {
    id: 'nat-commun-2026',
    year: 2026,
    title:
      'Single-cell TimeLapse-seq reveals MTA is an essential retrotransposon orchestrating mouse zygotic genome activation',
    authors: [
      'Wu Y', 'Shi H', 'Yan R', 'Wu J', 'Yang L', 'Xu L', 'Kou X', 'Zhao Y', 'Liu X', 'Lai L',
      'Tian S', 'Hu Y', 'Wang Q', 'Wang H', 'Gao S', 'Zhang XO', 'Gao Y',
    ],
    journal: 'Nature Communications',
    volume: '17',
    issue: '1',
    pages: '11028',
    doi: '10.1038/s41467-026-77750-3',
    impactFactor: 18.3,
    highlight: 'Yan R',
    license: 'CC BY-NC-ND 4.0',
    note: { zh: '共同第一作者', en: 'Co-first author' },
    figure: '/images/figures/2026-nc.webp',
    figureAlt: {
      zh: '单细胞 TimeLapse-seq 揭示 MTA 在受精卵基因组激活中的作用',
      en: 'Single-cell TimeLapse-seq reveals MTA in zygotic genome activation',
    },
  },
  {
    id: 'nsr-2024',
    year: 2024,
    title: 'Core factor of NEXT complex, ZCCHC8, governs the silencing of LINE1 during spermatogenesis',
    authors: [
      'Yan R', 'Qi M', 'Zhang P', 'Shen B', 'Yin J', 'Chen C', 'Tian S', 'Chen L', 'Huang X',
      'Wang H', 'Gao S', 'Wu Y', 'Gao Y',
    ],
    journal: 'National Science Review',
    volume: '12',
    issue: '1',
    pages: 'nwae407',
    doi: '10.1093/nsr/nwae407',
    impactFactor: 16.3,
    highlight: 'Yan R',
    coFirst: ['Yan R', 'Qi M', 'Zhang P'],
    license: 'CC BY 4.0',
    note: { zh: '共同第一作者（排名第一）', en: 'Co-first author (first in order)' },
    figure: '/images/figures/2024-nsr.webp',
    figureAlt: {
      zh: 'ZCCHC8 介导 LINE1 转座子沉默的机制模型',
      en: 'Model of ZCCHC8-mediated LINE1 silencing',
    },
  },
  {
    id: 'ncb-2022',
    year: 2022,
    title:
      'N6-methyladenosine regulates maternal RNA maintenance in oocytes and timely RNA decay during mouse maternal-to-zygotic transition',
    authors: [
      'Wu Y', 'Xu X', 'Qi M', 'Chen C', 'Li M', 'Yan R', 'Kou X', 'Zhao Y', 'Liu W', 'Li Y',
      'Liu X', 'Zhang M', 'Yi C', 'Liu H', 'Xiang J', 'Wang H', 'Shen B', 'Gao Y', 'Gao S',
    ],
    journal: 'Nature Cell Biology',
    volume: '24',
    issue: '6',
    pages: '917–927',
    doi: '10.1038/s41556-022-00915-x',
    impactFactor: 17.3,
    highlight: 'Yan R',
    license: null,
    figure: '/images/figures/2022-ncb.webp',
    figureAlt: {
      zh: 'm6A 调控母源 RNA 的维持与降解',
      en: 'm6A regulates maternal RNA maintenance and decay',
    },
  },
  {
    id: 'cell-reports-2019',
    year: 2019,
    title:
      'Nuclear Exosome Targeting Complex Core Factor Zcchc8 Regulates the Degradation of LINE1 RNA in Early Embryos and Embryonic Stem Cells',
    authors: [
      'Wu Y', 'Liu W', 'Chen J', 'Liu S', 'Wang M', 'Yang L', 'Chen C', 'Qi M', 'Xu Y', 'Qiao Z',
      'Yan R', 'Kou X', 'Zhao Y', 'Shen B', 'Yin J', 'Wang H', 'Gao Y', 'Gao S',
    ],
    journal: 'Cell Reports',
    volume: '29',
    issue: '8',
    pages: '2461–2472.e6',
    doi: '10.1016/j.celrep.2019.10.055',
    impactFactor: 7.5,
    highlight: 'Yan R',
    license: 'CC BY 4.0',
    figure: '/images/figures/2019-cr.webp',
    figureAlt: {
      zh: 'Zcchc8 调控早期胚胎与胚胎干细胞中 LINE1 RNA 的降解',
      en: 'Zcchc8 regulates LINE1 RNA degradation in early embryos and ES cells',
    },
  },
]

export function citation(p: Publication): string {
  const vol = p.volume ? `${p.volume}${p.issue ? `(${p.issue})` : ''}` : ''
  const tail = [vol, p.pages].filter(Boolean).join(':')
  return [p.journal, p.year, tail].filter(Boolean).join(' ')
}
