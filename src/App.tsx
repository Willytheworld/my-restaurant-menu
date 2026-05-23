import { useState, useEffect, useRef } from 'react'
import { LanguageProvider } from './hooks/useLanguage'
import Header from './components/Header'
import LanguageSwitcher from './components/LanguageSwitcher'
import CategoryNav from './components/CategoryNav'
import MenuSection from './components/MenuSection'
import ItemDetailModal from './components/ItemDetailModal'
import { menuCategories } from './data/menu-i18n'
import type { MenuItem } from './types/menu'

function MenuApp() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? '')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('section-', '')
            setActiveCategory(id)
          }
        })
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0 }
    )

    menuCategories.forEach((cat) => {
      const el = document.getElementById(`section-${cat.id}`)
      if (el) observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <>
      <LanguageSwitcher />
      <Header />
      <CategoryNav categories={menuCategories} activeId={activeCategory} />

      <main className="pb-8">
        {menuCategories.map((cat) => (
          <MenuSection
            key={cat.id}
            category={cat}
            onItemClick={setSelectedItem}
          />
        ))}
      </main>

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <MenuApp />
    </LanguageProvider>
  )
}
