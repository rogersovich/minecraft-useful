import { useState, useCallback } from 'react'
import { pickRandomMobs } from '../utils/randomizer'

export function useSlotMachine() {
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')

  const spin = useCallback((filteredMobs, count) => {
    if (filteredMobs.length < count) return
    setStatus('spinning')
    const picked = pickRandomMobs(filteredMobs, count)
    setResults(picked)
    return picked
  }, [])

  const finishSpin = useCallback(() => {
    setStatus('done')
  }, [])

  const swapMob = useCallback((slotIndex, newMob) => {
    setResults((prev) => {
      const next = [...prev]
      next[slotIndex] = newMob
      return next
    })
  }, [])

  const reorderMobs = useCallback((newOrder) => {
    setResults(newOrder)
  }, [])

  return { results, status, spin, finishSpin, swapMob, reorderMobs }
}
