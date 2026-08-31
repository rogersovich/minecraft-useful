import { useState, useEffect, useCallback, useMemo } from 'react'

const dataModules = {
  java: {
    '1.8': () => import('../data/java/1.8.json'),
    '1.9': () => import('../data/java/1.9.json'),
    '1.20': () => import('../data/java/1.20.json'),
    '1.20.1': () => import('../data/java/1.20.1.json'),
    '1.21': () => import('../data/java/1.21.json'),
    latest: () => import('../data/java/latest.json'),
  },
  bedrock: {
    latest: () => import('../data/bedrock/latest.json'),
  },
}

const modModules = {
  naturalist: () => import('../data/mods/naturalist.json'),
  mutant_monsters: () => import('../data/mods/mutant_monsters.json'),
}

export const VERSION_OPTIONS = {
  java: ['latest', '1.21', '1.20.1', '1.20', '1.9', '1.8'],
  bedrock: ['latest'],
}

export const AVAILABLE_MODS = [
  { id: 'naturalist', name: 'Naturalist', editions: ['java', 'bedrock'] },
  { id: 'mutant_monsters', name: 'Mutant Monsters', editions: ['java'] },
]

export function useMobData(edition, version, activeMods = []) {
  const [baseMobs, setBaseMobs] = useState([])
  const [modMobs, setModMobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const loader = dataModules[edition]?.[version]
    if (!loader) {
      setBaseMobs([])
      setLoading(false)
      return
    }
    loader().then((mod) => {
      setBaseMobs(mod.default?.mobs ?? mod.mobs ?? [])
      setLoading(false)
    })
  }, [edition, version])

  useEffect(() => {
    if (activeMods.length === 0) {
      setModMobs([])
      return
    }

    const validMods = activeMods.filter((modId) => {
      const modInfo = AVAILABLE_MODS.find((m) => m.id === modId)
      return modInfo && modInfo.editions.includes(edition)
    })

    if (validMods.length === 0) {
      setModMobs([])
      return
    }

    Promise.all(
      validMods.map((modId) => modModules[modId]?.())
    ).then((results) => {
      const mobs = results.flatMap((mod) => {
        const data = mod.default ?? mod
        return data.mobs ?? []
      })
      setModMobs(mobs)
    })
  }, [activeMods, edition])

  const allMobs = useMemo(() => [...baseMobs, ...modMobs], [baseMobs, modMobs])

  const getFilteredMobs = useCallback(
    (activeCategories) => {
      if (!activeCategories || activeCategories.length === 0) return allMobs
      return allMobs.filter((mob) => activeCategories.includes(mob.category))
    },
    [allMobs]
  )

  return { allMobs, getFilteredMobs, loading }
}
