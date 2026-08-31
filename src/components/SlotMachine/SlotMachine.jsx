import { useState, useCallback, useRef } from 'react'
import { Reorder, useDragControls } from 'framer-motion'
import SlotColumn from './SlotColumn'

function DraggableSlot({ mob, spinKey, index, allMobs, onMobClick, handleColumnStopped }) {
  const controls = useDragControls()

  return (
    <Reorder.Item
      value={mob}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.08, zIndex: 50, boxShadow: '0 8px 32px rgba(67,182,73,0.25)' }}
      className="rounded-2xl relative"
    >
      <div
        className="absolute top-1 left-1/2 -translate-x-1/2 z-10 cursor-grab active:cursor-grabbing px-2 py-0.5 rounded-md bg-mc-stone/10 hover:bg-mc-green/15 transition-colors"
        onPointerDown={(e) => controls.start(e)}
        style={{ touchAction: 'none' }}
      >
        <svg width="12" height="6" viewBox="0 0 12 6" fill="none">
          <circle cx="2" cy="1" r="1" fill="#8A8A8A" />
          <circle cx="6" cy="1" r="1" fill="#8A8A8A" />
          <circle cx="10" cy="1" r="1" fill="#8A8A8A" />
          <circle cx="2" cy="5" r="1" fill="#8A8A8A" />
          <circle cx="6" cy="5" r="1" fill="#8A8A8A" />
          <circle cx="10" cy="5" r="1" fill="#8A8A8A" />
        </svg>
      </div>
      <div onClick={() => onMobClick?.(index)} className="cursor-pointer">
        <SlotColumn
          key={`${spinKey}-${index}`}
          allMobs={allMobs}
          result={mob}
          delay={index}
          onStopped={handleColumnStopped}
          isDone
        />
      </div>
    </Reorder.Item>
  )
}

export default function SlotMachine({
  allMobs,
  results,
  status,
  mobCount,
  onSpin,
  onSpinComplete,
  onMobClick,
  onReorder,
  disabled,
  warning,
}) {
  const [spinKey, setSpinKey] = useState(0)
  const stoppedCountRef = useRef(0)

  const handleSpin = () => {
    stoppedCountRef.current = 0
    setSpinKey((k) => k + 1)
    onSpin()
  }

  const handleColumnStopped = useCallback(() => {
    stoppedCountRef.current += 1
    if (stoppedCountRef.current >= mobCount) {
      onSpinComplete?.()
    }
  }, [mobCount, onSpinComplete])

  const idleSlots = Array.from({ length: mobCount }, (_, i) => (
    <div
      key={i}
      className="slot-card rounded-2xl flex items-center justify-center w-[100px] h-[100px] sm:w-[110px] sm:h-[110px]"
    >
      <div className="flex flex-col items-center gap-1">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-mc-light dark:bg-white/10 border border-mc-border dark:border-white/10 flex items-center justify-center">
          <span className="text-2xl text-mc-stone/40 font-bold">?</span>
        </div>
        <span className="text-[10px] text-mc-stone/40 font-semibold">Empty</span>
      </div>
    </div>
  ))

  const spinningSlots = Array.from({ length: mobCount }, (_, i) => (
    <div key={i}>
      <SlotColumn
        key={`${spinKey}-${i}`}
        allMobs={allMobs}
        result={results[i] || null}
        delay={i}
        onStopped={handleColumnStopped}
      />
    </div>
  ))

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8">
      {status === 'done' ? (
        <Reorder.Group
          axis="x"
          values={results}
          onReorder={onReorder}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 list-none p-0 m-0"
        >
          {results.map((mob, i) => (
            <DraggableSlot
              key={mob.id}
              mob={mob}
              spinKey={spinKey}
              index={i}
              allMobs={allMobs}
              onMobClick={onMobClick}
              handleColumnStopped={handleColumnStopped}
            />
          ))}
        </Reorder.Group>
      ) : (
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {status === 'idle' ? idleSlots : spinningSlots}
        </div>
      )}

      {status === 'done' && (
        <p className="text-xs text-mc-stone font-medium">
          Drag to reorder · Click to swap
        </p>
      )}

      {warning && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <p className="text-red-500 text-sm font-medium">{warning}</p>
        </div>
      )}

      <button
        onClick={handleSpin}
        disabled={disabled || status === 'spinning'}
        className="btn-primary px-10 py-3.5 text-white font-bold text-base rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
      >
        {status === 'spinning' ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Spinning...
          </span>
        ) : status === 'done' ? 'Spin Again' : 'SPIN!'}
      </button>
    </div>
  )
}
