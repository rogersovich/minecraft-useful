import { useState, useRef } from 'react'
import { useMobData, VERSION_OPTIONS } from './hooks/useMobData'
import { useSlotMachine } from './hooks/useSlotMachine'
import Header from './components/Header'
import Footer from './components/Footer'
import EditionPicker from './components/Controls/EditionPicker'
import VersionDropdown from './components/Controls/VersionDropdown'
import MobCountDropdown from './components/Controls/MobCountDropdown'
import CategoryFilter from './components/Controls/CategoryFilter'
import ModToggle from './components/Controls/ModToggle'
import SlotMachine from './components/SlotMachine/SlotMachine'
import MobSwapModal from './components/MobSwapModal/MobSwapModal'
import ShareButton from './components/ShareButton'

const ALL_CATEGORIES = ['hostile', 'passive', 'neutral', 'boss']

function App() {
  const [edition, setEdition] = useState('java')
  const [version, setVersion] = useState('latest')
  const [mobCount, setMobCount] = useState(6)
  const [activeCategories, setActiveCategories] = useState(ALL_CATEGORIES)
  const [activeMods, setActiveMods] = useState([])
  const [swapTarget, setSwapTarget] = useState(null)

  const slotAreaRef = useRef(null)
  const { getFilteredMobs, loading } = useMobData(edition, version, activeMods)
  const { results, status, spin, finishSpin, swapMob } = useSlotMachine()
  const filteredMobs = getFilteredMobs(activeCategories)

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
      <Header />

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
        </div>

        <div ref={slotAreaRef} className="card-surface-elevated rounded-2xl sm:rounded-3xl p-5 sm:p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-mc-border" />
            <span className="text-xs font-semibold text-mc-stone uppercase tracking-wider">
              {edition === 'java' ? 'Java' : 'Bedrock'} · {version === 'latest' ? 'Latest' : `v${version}`}
              {activeMods.length > 0 && ' + Mods'}
            </span>
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-l from-transparent to-mc-border" />
          </div>
          <SlotMachine
            allMobs={filteredMobs}
            results={results}
            status={status}
            mobCount={mobCount}
            onSpin={handleSpin}
            onSpinComplete={finishSpin}
            onMobClick={handleMobClick}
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
    </div>
  )
}

export default App
