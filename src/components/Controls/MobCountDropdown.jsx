const COUNTS = [4, 5, 6]

export default function MobCountDropdown({ count, onCountChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-mc-stone uppercase tracking-wider">Slots</label>
      <div className="flex rounded-xl bg-mc-light dark:bg-white/5 p-1 gap-1">
        {COUNTS.map((c) => (
          <button
            key={c}
            onClick={() => onCountChange(c)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer min-w-[44px] ${
              count === c
                ? 'bg-white dark:bg-white/15 text-mc-dark dark:text-white shadow-sm'
                : 'text-mc-stone hover:text-mc-dark dark:hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
