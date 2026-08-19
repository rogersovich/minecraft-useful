import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { shuffleArray } from '../../utils/randomizer'

const CYCLE_INTERVAL = 70

function MobImage({ mob, size = 'md' }) {
  const sizeClass = size === 'md' ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-10 h-10'
  const textSize = size === 'md' ? 'text-lg sm:text-xl' : 'text-base'

  if (!mob) {
    return (
      <div className={`${sizeClass} rounded-xl bg-mc-light border border-mc-border flex items-center justify-center`}>
        <span className="text-mc-stone/40 text-2xl font-bold">?</span>
      </div>
    )
  }

  return (
    <div className={`${sizeClass} rounded-xl bg-gradient-to-br from-mc-green/10 to-mc-green/5 border border-mc-green/20 flex items-center justify-center overflow-hidden p-1`}>
      <img
        src={`/mobs/${mob.image}`}
        alt={mob.name}
        className="w-full h-full object-contain"
        onError={(e) => {
          e.target.style.display = 'none'
          e.target.nextSibling.style.display = 'flex'
        }}
      />
      <span className={`text-mc-green ${textSize} font-bold hidden items-center justify-center`}>
        {mob.name?.charAt(0)}
      </span>
    </div>
  )
}

export default function SlotColumn({
  allMobs,
  result,
  delay = 0,
  onStopped,
}) {
  const [displayMob, setDisplayMob] = useState(null)
  const [isStopped, setIsStopped] = useState(false)
  const intervalRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const shuffled = shuffleArray(allMobs)
    let index = 0

    intervalRef.current = setInterval(() => {
      setDisplayMob(shuffled[index % shuffled.length])
      index += 1
    }, CYCLE_INTERVAL)

    const stopDelay = 1200 + delay * 400
    timeoutRef.current = setTimeout(() => {
      clearInterval(intervalRef.current)
      setDisplayMob(result)
      setIsStopped(true)
      onStopped?.()
    }, stopDelay)

    return () => {
      clearInterval(intervalRef.current)
      clearTimeout(timeoutRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`relative overflow-hidden rounded-2xl w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] transition-all duration-300 ${
      isStopped ? 'slot-card-done cursor-pointer' : 'slot-card'
    }`}>
      <div className="absolute inset-0 flex items-center justify-center p-2">
        {isStopped ? (
          <motion.div
            initial={{ scale: 1.3, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="flex flex-col items-center gap-1"
          >
            <MobImage mob={result} />
            <span className="text-mc-dark text-[10px] sm:text-[11px] font-bold text-center leading-tight">
              {result?.name}
            </span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-mc-light border border-mc-border flex items-center justify-center overflow-hidden p-1">
              {displayMob?.image ? (
                <img
                  src={`/mobs/${displayMob.image}`}
                  alt=""
                  className="w-full h-full object-contain opacity-50 blur-[1px]"
                />
              ) : (
                <span className="text-mc-stone text-lg sm:text-xl font-bold">?</span>
              )}
            </div>
            <span className="text-mc-stone text-[10px] sm:text-[11px] font-semibold text-center leading-tight truncate max-w-[80px]">
              {displayMob?.name || '...'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
