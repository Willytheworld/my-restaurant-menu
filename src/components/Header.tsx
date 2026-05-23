import { storeName, storeAddress, storePhones, storeBbqNote } from '../data/site-info'
import { useLanguage } from '../hooks/useLanguage'

export default function Header() {
  const { lang } = useLanguage()

  return (
    <header>
      {/* Hero Image */}
      <div className="relative w-full h-56 overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-noodle.png`}
          alt={storeName[lang]}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h1 className="text-2xl font-bold text-white tracking-wide drop-shadow-lg">
            {storeName[lang]}
          </h1>
        </div>
      </div>

      {/* Store Info */}
      <div className="bg-primary text-white px-4 py-3 space-y-1.5">
        <div className="flex items-start gap-2 text-sm">
          <span className="mt-0.5 flex-shrink-0">📍</span>
          <span className="opacity-90">{storeAddress[lang]}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {storePhones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/-/g, '')}`}
              className="flex items-center gap-1.5 text-sm opacity-90 hover:opacity-100"
            >
              <span>📞</span>
              <span>{phone}</span>
            </a>
          ))}
        </div>
      </div>

      {/* BBQ Notice */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center gap-2">
        <span className="text-amber-600 text-sm">⚠️</span>
        <span className="text-amber-700 text-sm font-medium">{storeBbqNote[lang]}</span>
      </div>
    </header>
  )
}
