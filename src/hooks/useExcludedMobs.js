import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'mc-excluded-mobs'

function loadExcluded() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useExcludedMobs() {
  const [excludedIds, setExcludedIds] = useState(loadExcluded)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(excludedIds))
    } catch {}
  }, [excludedIds])

  const toggleExclude = useCallback((mobId) => {
    setExcludedIds((prev) =>
      prev.includes(mobId)
        ? prev.filter((id) => id !== mobId)
        : [...prev, mobId]
    )
  }, [])

  const isExcluded = useCallback(
    (mobId) => excludedIds.includes(mobId),
    [excludedIds]
  )

  const clearExclusions = useCallback(() => setExcludedIds([]), [])

  return { excludedIds, toggleExclude, isExcluded, clearExclusions }
}
