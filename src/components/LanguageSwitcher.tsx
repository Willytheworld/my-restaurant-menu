import { useLanguage } from '../hooks/useLanguage'
import type { Lang } from '../types/menu'

const LANGS: { code: Lang; label: string }[] = [
  { code: 'zh', label: '繁中' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center justify-center gap-1 px-4 py-2">
        {LANGS.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => setLang(code)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              lang === code
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-500 hover:text-primary hover:bg-red-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
