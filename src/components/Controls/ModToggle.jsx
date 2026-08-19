import { AVAILABLE_MODS } from '../../hooks/useMobData'

export default function ModToggle({ edition, activeMods, onModsChange }) {
  const availableForEdition = AVAILABLE_MODS.filter((mod) =>
    mod.editions.includes(edition)
  )

  if (availableForEdition.length === 0) return null

  const toggle = (modId) => {
    const isActive = activeMods.includes(modId)
    const next = isActive
      ? activeMods.filter((id) => id !== modId)
      : [...activeMods, modId]
    onModsChange(next)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-mc-stone uppercase tracking-wider">Mods</label>
      <div className="flex flex-wrap gap-2">
        {availableForEdition.map((mod) => {
          const active = activeMods.includes(mod.id)
          return (
            <button
              key={mod.id}
              onClick={() => toggle(mod.id)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border"
              style={{
                background: active ? 'rgba(67, 182, 73, 0.08)' : 'transparent',
                borderColor: active ? 'rgba(67, 182, 73, 0.3)' : '#E8E5DD',
                color: active ? '#43B649' : '#8A8A8A',
              }}
            >
              <span
                className="relative flex h-4 w-7 rounded-full transition-colors duration-200"
                style={{
                  background: active ? '#43B649' : '#D4D4D4',
                }}
              >
                <span
                  className="absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform duration-200"
                  style={{
                    transform: active ? 'translateX(13px)' : 'translateX(2px)',
                  }}
                />
              </span>
              {mod.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
