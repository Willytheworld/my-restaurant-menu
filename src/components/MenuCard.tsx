import { useLanguage } from '../hooks/useLanguage'
import TagBadge from './TagBadge'
import type { MenuItem } from '../types/menu'

interface Props {
  item: MenuItem
  onClick: (item: MenuItem) => void
}

export default function MenuCard({ item, onClick }: Props) {
  const { lang } = useLanguage()

  return (
    <button
      onClick={() => onClick(item)}
      className="w-full flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-left active:scale-[0.98] transition-transform"
    >
      {/* Thumbnail */}
      <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-red-50 flex items-center justify-center">
        {item.image ? (
          <img
            src={`${import.meta.env.BASE_URL}images/${item.image}`}
            alt={item.name[lang]}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="text-3xl">{item.emoji}</span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-[15px] leading-tight truncate">
          {item.name[lang]}
        </p>
        <p className="text-primary font-bold text-sm mt-0.5">
          NT${item.price}
        </p>
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1.5">
            {item.tags.map((tag) => (
              <TagBadge key={tag} code={tag} />
            ))}
          </div>
        )}
      </div>

      <span className="text-gray-300 flex-shrink-0">›</span>
    </button>
  )
}
