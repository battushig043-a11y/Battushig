export const DEPARTMENTS = ['Удирдлага', 'Хөгжүүлэлт', 'Маркетинг', 'Санхүү', 'Хүний нөөц', 'Борлуулалт'] as const

export type Department = (typeof DEPARTMENTS)[number]
