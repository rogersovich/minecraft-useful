const EDITIONS = [
  { value: 'java', label: 'Java' },
  { value: 'bedrock', label: 'Bedrock' },
]

export default function EditionPicker({ edition, onEditionChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-mc-stone uppercase tracking-wider">Edition</label>
      <div className="flex rounded-xl bg-mc-light p-1 gap-1">
        {EDITIONS.map((e) => (
          <button
            key={e.value}
            onClick={() => onEditionChange(e.value)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              edition === e.value
                ? 'bg-white text-mc-dark shadow-sm'
                : 'text-mc-stone hover:text-mc-dark'
            }`}
          >
            {e.label}
          </button>
        ))}
      </div>
    </div>
  )
}
