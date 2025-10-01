import { useEffect, useState } from 'react'
import type { GeoNote } from '../types'
import { loadAll, saveAll } from '../lib/storage'
import { nanoid } from '../lib/utils'

export function useGeoStore() {
  const [items, setItems] = useState<GeoNote[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      const loaded = await loadAll()
      setItems(loaded.sort((a,b)=> b.createdAt.localeCompare(a.createdAt)))
      setLoading(false)
    })()
  }, [])

  useEffect(() => { saveAll(items) }, [items])

  const add = (note: Omit<GeoNote,'id'|'createdAt'>) => {
    const full: GeoNote = { id: nanoid(), createdAt: new Date().toISOString(), ...note }
    setItems(prev => [full, ...prev])
    return full
  }

  const remove = (id: string) => setItems(prev => prev.filter(x => x.id !== id))

  return { items, add, remove, loading }
}
