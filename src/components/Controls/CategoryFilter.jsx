const CATEGORIES = [
  { value: 'hostile', label: 'Hostile', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.08)' },
  { value: 'passive', label: 'Passive', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.08)' },
  { value: 'neutral', label: 'Neutral', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.08)' },
  { value: 'boss', label: 'Boss', color: '#A855F7', bg: 'rgba(168, 85, 247, 0.08)' },
]

export default function CategoryFilter({ activeCategories, onCategoriesChange }) {
  const toggle = (category) => {
    const isActive = activeCategories.includes(category)
    if (isActive && activeCategories.length === 1) return
    const next = isActive
      ? activeCategories.filter((c) => c !== category)
      : [...activeCategories, category]
    onCategoriesChange(next)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-mc-stone uppercase tracking-wider">Categories</label>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCategories.includes(cat.value)
          return (
            <button
              key={cat.value}
              onClick={() => toggle(cat.value)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                active ? '' : 'border-mc-border dark:border-white/10'
              }`}
              style={{
                background: active ? cat.bg : 'transparent',
                borderColor: active ? cat.color + '30' : undefined,
                color: active ? cat.color : '#8A8A8A',
                opacity: active ? 1 : 0.6,
              }}
            >
              <span
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background: active ? cat.color : '#D4D4D4',
                  boxShadow: active ? `0 0 6px ${cat.color}60` : 'none',
                }}
              />
              {cat.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
