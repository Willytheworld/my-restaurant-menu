import { useEffect } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { useScrollLock } from '../hooks/useScrollLock'
import TagBadge from './TagBadge'
import type { MenuItem } from '../types/menu'

interface Props {
  item: MenuItem | null
  onClose: () => void
}

export default function ItemDetailModal({ item, onClose }: Props) {
  const { lang } = useLanguage()
  const { lock, unlock } = useScrollLock()

  useEffect(() => {
    if (item) {
      lock()
    } else {
      unlock()
    }
    return () => {
      unlock()
    }
  }, [item])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Sheet */}
      <div
        className="relative w-full max-w-lg bg-white rounded-t-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50 transition-colors"
        >
          ✕
        </button>

        {/* Image / Emoji Hero */}
        <div className="w-full h-56 bg-red-50 flex items-center justify-center overflow-hidden">
          {item.image ? (
            <img
              src={`${import.meta.env.BASE_URL}images/${item.image}`}
              alt={item.name[lang]}
              className="w-full h-full object-cover"
              style={{ touchAction: 'pinch-zoom' }}
            />
          ) : (
            <span className="text-8xl">{item.emoji}</span>
          )}
        </div>

        {/* Details */}
        <div className="p-5 pb-8">
          <h2 className="text-xl font-bold text-gray-900">{item.name[lang]}</h2>
          <p className="text-2xl font-bold text-primary mt-1">NT${item.price}</p>

          {item.description && (
            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              {item.description[lang]}
            </p>
          )}

          {item.note && (
            <p className="text-amber-700 text-sm mt-2 bg-amber-50 px-3 py-2 rounded-lg">
              {item.note[lang]}
            </p>
          )}

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {item.tags.map((tag) => (
                <TagBadge key={tag} code={tag} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
