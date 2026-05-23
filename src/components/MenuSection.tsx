import { useLanguage } from '../hooks/useLanguage'
import MenuCard from './MenuCard'
import type { MenuCategory, MenuItem } from '../types/menu'

interface Props {
  category: MenuCategory
  onItemClick: (item: MenuItem) => void
}

export default function MenuSection({ category, onItemClick }: Props) {
  const { lang } = useLanguage()

  return (
    <section id={`section-${category.id}`} className="mb-6">
      <div className="flex items-center gap-3 px-4 py-3">
        <h2 className="text-lg font-bold text-gray-900">{category.name[lang]}</h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {category.note && (
        <div className="mx-4 mb-3 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
          <span className="text-sm">⚠️</span>
          <span className="text-amber-700 text-xs font-medium">{category.note[lang]}</span>
        </div>
      )}

      <div className="px-4 space-y-2">
        {category.items.map((item) => (
          <MenuCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </section>
  )
}
