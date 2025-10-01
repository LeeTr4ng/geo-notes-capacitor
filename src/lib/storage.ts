import { Preferences } from '@capacitor/preferences'
import type { GeoNote } from '../types'

const KEY = 'geo_notes_items_v1'

export async function loadAll(): Promise<GeoNote[]> {
  const { value } = await Preferences.get({ key: KEY })
  if (!value) return []
  try {
    const parsed = JSON.parse(value) as GeoNote[]
    return Array.isArray(parsed) ? parsed : []
  } catch { return [] }
}

export async function saveAll(items: GeoNote[]) {
  await Preferences.set({ key: KEY, value: JSON.stringify(items) })
}
