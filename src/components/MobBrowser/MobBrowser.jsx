import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORY_META = {
  hostile: { label: 'Hostile', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.08)', darkBg: 'rgba(239, 68, 68, 0.15)' },
  passive: { label: 'Passive', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.08)', darkBg: 'rgba(34, 197, 94, 0.15)' },
  neutral: { label: 'Neutral', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.08)', darkBg: 'rgba(245, 158, 11, 0.15)' },
  boss: { label: 'Boss', color: '#A855F7', bg: 'rgba(168, 85, 247, 0.08)', darkBg: 'rgba(168, 85, 247, 0.15)' },
}

function MobImage({ mob }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="w-10 h-10 rounded-lg bg-mc-light dark:bg-white/10 border border-mc-border dark:border-white/10 flex items-center justify-center overflow-hidden p-0.5">
      {!imgError && mob.image ? (
        <img
          src={`/mobs/${mob.image}`}
          alt={mob.name}
          className="w-full h-full object-contain"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-mc-green text-sm font-bold">
          {mob.name?.charAt(0)}
        </span>
      )}
    </div>
  )
}

export default function MobBrowser({ isOpen, allMobs, excludedIds = [], onToggleExclude, onClearExclusions, onClose }) {
  const [activeTab, setActiveTab] = useState('hostile')
  const [search, setSearch] = useState('')
  const searchRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setSearch('')
      setTimeout(() => searchRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      return () => document.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  const grouped = {}
  for (const cat of Object.keys(CATEGORY_META)) {
    grouped[cat] = allMobs.filter(
      (m) => m.category === cat && m.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  const totalFiltered = Object.values(grouped).reduce((sum, arr) => sum + arr.length, 0)
  const excludedCount = excludedIds.length

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={onClose} />

          <motion.div
            className="relative bg-white/95 dark:bg-[#1E1E1E]/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-white/50 dark:border-white/10"
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="p-5 border-b border-mc-border/50 dark:border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-mc-dark dark:text-white">Mob Browser</h2>
                  <p className="text-xs text-mc-stone mt-0.5">
                    {allMobs.length} mobs available · {totalFiltered} shown
                    {excludedCount > 0 && (
                      <span className="text-red-400"> · {excludedCount} excluded</span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {excludedCount > 0 && (
                    <button
                      onClick={onClearExclusions}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-all cursor-pointer"
                    >
                      Reset ({excludedCount})
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-xl bg-mc-light dark:bg-white/10 hover:bg-red-50 dark:hover:bg-red-500/20 text-mc-stone hover:text-red-400 flex items-center justify-center transition-all cursor-pointer"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M1 1l12 12M13 1L1 13" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="relative mb-4">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-mc-stone" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="7" cy="7" r="5" />
                  <path d="M11 11l3 3" />
                </svg>
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search mobs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-mc-light dark:bg-white/5 border border-mc-border dark:border-white/10 focus:border-mc-green focus:outline-none focus:ring-2 focus:ring-mc-green/10 text-sm font-medium text-mc-dark dark:text-white placeholder:text-mc-stone/50 transition-all"
                />
              </div>

              <div className="flex gap-1.5">
                {Object.entries(CATEGORY_META).map(([key, meta]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border"
                    style={{
                      background: activeTab === key ? meta.bg : 'transparent',
                      borderColor: activeTab === key ? meta.color + '30' : 'transparent',
                      color: activeTab === key ? meta.color : '#8A8A8A',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: activeTab === key ? meta.color : '#D4D4D4' }}
                    />
                    {meta.label}
                    <span className="opacity-60">({grouped[key]?.length || 0})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
              {grouped[activeTab]?.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-mc-stone text-sm">No mobs found</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {grouped[activeTab]?.map((mob) => {
                    const excluded = excludedIds.includes(mob.id)
                    return (
                      <div
                        key={mob.id}
                        onClick={() => onToggleExclude?.(mob.id)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer select-none ${
                          excluded
                            ? 'border-red-500/30 bg-red-500/5 dark:bg-red-500/10 opacity-50'
                            : 'border-mc-border/50 dark:border-white/5 bg-mc-light/50 dark:bg-white/3 hover:border-mc-green/20'
                        }`}
                      >
                        <div className={excluded ? 'grayscale' : ''}>
                          <MobImage mob={mob} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold truncate ${
                            excluded
                              ? 'text-mc-stone line-through'
                              : 'text-mc-dark dark:text-white'
                          }`}>
                            {mob.name}
                          </p>
                          {mob.mod && (
                            <p className="text-[10px] text-mc-green font-medium mt-0.5 truncate">
                              {mob.mod}
                            </p>
                          )}
                        </div>
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          excluded
                            ? 'border-red-400 bg-red-400'
                            : 'border-mc-border dark:border-white/20'
                        }`}>
                          {excluded && (
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                              <path d="M2 2l6 6M8 2L2 8" />
                            </svg>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="p-3 border-t border-mc-border/50 dark:border-white/10 text-center">
              <p className="text-[11px] text-mc-stone">
                Click mob to exclude/include from randomizer
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
