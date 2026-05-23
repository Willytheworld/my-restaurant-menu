import type { Tag } from '../types/menu'

export const tags: Tag[] = [
  {
    code: 'spicy',
    emoji: '🌶️',
    label: { zh: '辣', en: 'Spicy', ja: '辛口', ko: '매운맛' },
  },
  {
    code: 'vegetarian',
    emoji: '🥦',
    label: { zh: '素食', en: 'Vegetarian', ja: '菜食', ko: '채식' },
  },
  {
    code: 'drink',
    emoji: '🥤',
    label: { zh: '飲料', en: 'Drink', ja: 'ドリンク', ko: '음료' },
  },
  {
    code: 'sideDish',
    emoji: '🍽️',
    label: { zh: '小菜', en: 'Side', ja: '小鉢', ko: '사이드' },
  },
]

export const tagMap: Record<string, Tag> = Object.fromEntries(
  tags.map((t) => [t.code, t])
)
