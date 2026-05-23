import { tagMap } from '../data/tags'
import { useLanguage } from '../hooks/useLanguage'

interface Props {
  code: string
}

export default function TagBadge({ code }: Props) {
  const { lang } = useLanguage()
  const tag = tagMap[code]
  if (!tag) return null

  return (
    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-primary border border-red-100">
      <span>{tag.emoji}</span>
      <span>{tag.label[lang]}</span>
    </span>
  )
}
