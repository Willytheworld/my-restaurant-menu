export type Lang = 'zh' | 'en' | 'ja' | 'ko'

export type I18nText = Record<Lang, string>

export interface Tag {
  code: string
  emoji: string
  label: I18nText
}

export interface MenuItem {
  id: string
  name: I18nText
  category: string
  price: number
  emoji: string
  image: string | null
  tags: string[]
  description: I18nText | null
  note: I18nText | null
}

export interface MenuCategory {
  id: string
  name: I18nText
  note: I18nText | null
  items: MenuItem[]
}
