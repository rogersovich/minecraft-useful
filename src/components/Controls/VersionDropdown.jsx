import { VERSION_OPTIONS } from '../../hooks/useMobData'

export default function VersionDropdown({ edition, version, onVersionChange }) {
  const versions = VERSION_OPTIONS[edition] || []

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-mc-stone uppercase tracking-wider">Version</label>
      <select
        value={version}
        onChange={(e) => onVersionChange(e.target.value)}
        className="select-modern px-4 py-2.5 rounded-xl border border-mc-border dark:border-white/10 bg-white dark:bg-[#2A2A2A] text-mc-dark dark:text-white text-sm font-semibold cursor-pointer focus:border-mc-green focus:outline-none focus:ring-2 focus:ring-mc-green/10 transition-all"
      >
        {versions.map((v) => (
          <option key={v} value={v}>
            {v === 'latest' ? 'Latest' : `v${v}`}
          </option>
        ))}
      </select>
    </div>
  )
}
