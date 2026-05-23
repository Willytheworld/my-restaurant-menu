import { useLanguage } from '../hooks/useLanguage'
import type { MenuCategory } from '../types/menu'

interface Props {
  categories: MenuCategory[]
  activeId: string
}

export default function CategoryNav({ categories, activeId }: Props) {
  const { lang } = useLanguage()

  const scrollTo = (id: string) => {
    const el = document.getElementById(`section-${id}`)
    if (!el) return
    const offset = 96
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className="sticky top-[44px] z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollTo(cat.id)}
            className={`flex-shrink-0 px-5 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeId === cat.id
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {cat.name[lang]}
          </button>
        ))}
      </div>
    </div>
  )
}
