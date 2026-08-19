import { useState, useCallback, useRef } from 'react'
import SlotColumn from './SlotColumn'

export default function SlotMachine({
  allMobs,
  results,
  status,
  mobCount,
  onSpin,
  onSpinComplete,
  onMobClick,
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

  const slots = Array.from({ length: mobCount }, (_, i) => ({
    result: results[i] || null,
    index: i,
  }))

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8">
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {slots.map((slot, i) => (
          <div
            key={i}
            className="transition-transform duration-200"
            onClick={() => status === 'done' && onMobClick?.(i)}
          >
            {status === 'idle' ? (
              <div className="slot-card rounded-2xl flex items-center justify-center w-[100px] h-[100px] sm:w-[110px] sm:h-[110px]">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-mc-light border border-mc-border flex items-center justify-center">
                    <span className="text-2xl text-mc-stone/40 font-bold">?</span>
                  </div>
                  <span className="text-[10px] text-mc-stone/40 font-semibold">Empty</span>
                </div>
              </div>
            ) : (
              <SlotColumn
                key={`${spinKey}-${i}`}
                allMobs={allMobs}
                result={slot.result}
                delay={i}
                onStopped={handleColumnStopped}
              />
            )}
          </div>
        ))}
      </div>

      {status === 'done' && (
        <p className="text-xs text-mc-stone font-medium">
          Click any mob to swap it
        </p>
      )}

      {warning && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-100">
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
