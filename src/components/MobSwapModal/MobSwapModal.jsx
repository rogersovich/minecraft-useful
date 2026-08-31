import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MobSwapModal({ isOpen, mobs, excludeIds, currentMob, onSelect, onClose }) {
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

  const availableMobs = mobs
    .filter((mob) => !excludeIds.includes(mob.id))
    .filter((mob) => mob.name.toLowerCase().includes(search.toLowerCase()))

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
            className="relative bg-white/95 dark:bg-[#1E1E1E]/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden border border-white/50 dark:border-white/10"
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="p-5 border-b border-mc-border/50 dark:border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {currentMob?.image && (
                    <div className="w-10 h-10 rounded-xl bg-mc-light dark:bg-white/10 border border-mc-border dark:border-white/10 flex items-center justify-center overflow-hidden p-1">
                      <img src={`/mobs/${currentMob.image}`} alt={currentMob.name} className="w-full h-full object-contain" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-lg font-bold text-mc-dark dark:text-white">Swap Mob</h2>
                    <p className="text-xs text-mc-stone mt-0.5">
                      Replacing <span className="font-semibold text-mc-green">{currentMob?.name}</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-xl bg-mc-light dark:bg-white/10 hover:bg-red-50 dark:hover:bg-red-500/20 text-mc-stone hover:text-red-400 flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M1 1l12 12M13 1L1 13" />
                  </svg>
                </button>
              </div>
              <div className="relative">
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
            </div>

            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
              {availableMobs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-mc-stone text-sm">No mobs found</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {availableMobs.map((mob) => (
                    <button
                      key={mob.id}
                      onClick={() => onSelect(mob)}
                      className="group flex flex-col items-center gap-1.5 p-3 rounded-2xl border border-transparent hover:border-mc-green/20 hover:bg-mc-green/5 transition-all cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-xl bg-mc-light dark:bg-white/10 border border-mc-border dark:border-white/10 group-hover:border-mc-green/30 flex items-center justify-center overflow-hidden p-1 transition-all">
                        {mob.image ? (
                          <img
                            src={`/mobs/${mob.image}`}
                            alt={mob.name}
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                          />
                        ) : (
                          <span className="text-mc-dark dark:text-white text-lg font-bold group-hover:text-mc-green transition-colors">
                            {mob.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-mc-dark/70 dark:text-white/70 group-hover:text-mc-dark dark:group-hover:text-white text-center leading-tight transition-colors">
                        {mob.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
