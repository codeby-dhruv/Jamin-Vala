import { addDoc, collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import { MOCK_PROPERTIES } from '../data/mockProperties'
import type { Property } from '../types'

const COLLECTION = 'listings'

export async function fetchListings(): Promise<{
  items: Property[]
  source: 'firestore' | 'demo'
}> {
  if (!db) return { items: MOCK_PROPERTIES, source: 'demo' }
  try {
    const snap = await getDocs(collection(db, COLLECTION))
    if (snap.empty) return { items: MOCK_PROPERTIES, source: 'demo' }
    const items = snap.docs.map((d) => ({
      ...(d.data() as Omit<Property, 'id'>),
      id: d.id,
    }))
    items.sort((a, b) => b.createdAt - a.createdAt)
    return { items, source: 'firestore' }
  } catch {
    return { items: MOCK_PROPERTIES, source: 'demo' }
  }
}

export async function saveListing(
  property: Omit<Property, 'id'>,
): Promise<string | null> {
  if (!db) return null
  try {
    const ref = await addDoc(collection(db, COLLECTION), property)
    return ref.id
  } catch {
    return null
  }
}
