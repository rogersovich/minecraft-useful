import { useState, useRef } from 'react'
import { useMobData, VERSION_OPTIONS, AVAILABLE_MODS } from './hooks/useMobData'
import { useSlotMachine } from './hooks/useSlotMachine'
import { useDarkMode } from './hooks/useDarkMode'
import { useExcludedMobs } from './hooks/useExcludedMobs'
import Header from './components/Header'
import Footer from './components/Footer'
import EditionPicker from './components/Controls/EditionPicker'
import VersionDropdown from './components/Controls/VersionDropdown'
import MobCountDropdown from './components/Controls/MobCountDropdown'
import CategoryFilter from './components/Controls/CategoryFilter'
import ModToggle from './components/Controls/ModToggle'
import SlotMachine from './components/SlotMachine/SlotMachine'
import MobSwapModal from './components/MobSwapModal/MobSwapModal'
import MobBrowser from './components/MobBrowser/MobBrowser'
import ShareButton from './components/ShareButton'

const ALL_CATEGORIES = ['hostile', 'passive', 'neutral', 'boss']

function App() {
  const [dark, setDark] = useDarkMode()
  const [edition, setEdition] = useState('java')
  const [version, setVersion] = useState('latest')
  const [mobCount, setMobCount] = useState(6)
  const [activeCategories, setActiveCategories] = useState(ALL_CATEGORIES)
  const [activeMods, setActiveMods] = useState(() => AVAILABLE_MODS.map((m) => m.id))
  const [swapTarget, setSwapTarget] = useState(null)
  const [showBrowser, setShowBrowser] = useState(false)

  const slotAreaRef = useRef(null)
  const { allMobs, getFilteredMobs, loading } = useMobData(edition, version, activeMods)
  const { results, status, spin, finishSpin, swapMob, reorderMobs } = useSlotMachine()
  const { excludedIds, toggleExclude, isExcluded, clearExclusions } = useExcludedMobs()
  const filteredMobs = getFilteredMobs(activeCategories).filter((m) => !excludedIds.includes(m.id))

  const notEnoughMobs = filteredMobs.length < mobCount
  const warning = notEnoughMobs
    ? `Not enough mobs for ${mobCount} slots (${filteredMobs.length} available)`
    : null

  const handleEditionChange = (newEdition) => {
    setEdition(newEdition)
    setVersion(VERSION_OPTIONS[newEdition][0])
  }

  const handleSpin = () => spin(filteredMobs, mobCount)

  const handleMobClick = (index) => {
    if (status !== 'done') return
    setSwapTarget(index)
  }

  const handleSwap = (newMob) => {
    if (swapTarget !== null) {
      swapMob(swapTarget, newMob)
      setSwapTarget(null)
    }
  }

  return (
    <div className="min-h-screen font-minecraft flex flex-col">
      <Header dark={dark} onToggleDark={() => setDark(!dark)} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 sm:py-10 flex flex-col gap-5">
        <div className="card-surface rounded-2xl sm:rounded-3xl p-4 sm:p-6">
          <div className="flex flex-wrap gap-4 sm:gap-6 items-end mb-5">
            <EditionPicker edition={edition} onEditionChange={handleEditionChange} />
            <VersionDropdown edition={edition} version={version} onVersionChange={setVersion} />
            <MobCountDropdown count={mobCount} onCountChange={setMobCount} />
          </div>
          <div className="flex flex-col gap-4">
            <CategoryFilter activeCategories={activeCategories} onCategoriesChange={setActiveCategories} />
            <ModToggle edition={edition} activeMods={activeMods} onModsChange={setActiveMods} />
          </div>

          <div className="mt-4 pt-4 border-t border-mc-border/50 dark:border-white/5">
            <button
              onClick={() => setShowBrowser(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-mc-stone hover:text-mc-green bg-mc-light/50 dark:bg-white/5 hover:bg-mc-green/5 border border-mc-border/50 dark:border-white/5 hover:border-mc-green/20 transition-all cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <rect x="1" y="1" width="6" height="6" rx="1" />
                <rect x="9" y="1" width="6" height="6" rx="1" />
                <rect x="1" y="9" width="6" height="6" rx="1" />
                <rect x="9" y="9" width="6" height="6" rx="1" />
              </svg>
              Browse All Mobs
              <span className="text-xs opacity-60">({allMobs.length})</span>
              {excludedIds.length > 0 && (
                <span className="text-[10px] text-red-400 font-semibold">-{excludedIds.length}</span>
              )}
            </button>
          </div>
        </div>

        <div ref={slotAreaRef} className="card-surface-elevated rounded-2xl sm:rounded-3xl p-5 sm:p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-mc-border dark:to-white/10" />
            <span className="text-xs font-semibold text-mc-stone uppercase tracking-wider">
              {edition === 'java' ? 'Java' : 'Bedrock'} · {version === 'latest' ? 'Latest' : `v${version}`}
              {activeMods.length > 0 && ' + Mods'}
            </span>
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-l from-transparent to-mc-border dark:to-white/10" />
          </div>
          <SlotMachine
            allMobs={filteredMobs}
            results={results}
            status={status}
            mobCount={mobCount}
            onSpin={handleSpin}
            onSpinComplete={finishSpin}
            onMobClick={handleMobClick}
            onReorder={reorderMobs}
            disabled={notEnoughMobs || loading}
            warning={warning}
          />
        </div>

        {status === 'done' && (
          <div className="flex justify-center">
            <ShareButton targetRef={slotAreaRef} disabled={status !== 'done'} />
          </div>
        )}
      </main>

      <Footer />

      <MobSwapModal
        isOpen={swapTarget !== null}
        mobs={filteredMobs}
        excludeIds={results.map((m) => m.id)}
        currentMob={swapTarget !== null ? results[swapTarget] : null}
        onSelect={handleSwap}
        onClose={() => setSwapTarget(null)}
      />

      <MobBrowser
        isOpen={showBrowser}
        allMobs={allMobs}
        excludedIds={excludedIds}
        onToggleExclude={toggleExclude}
        onClearExclusions={clearExclusions}
        onClose={() => setShowBrowser(false)}
      />
    </div>
  )
}

export default App
