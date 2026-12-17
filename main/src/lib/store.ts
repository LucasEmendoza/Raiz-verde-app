import { useCallback, useEffect, useState } from 'react'
import type { CompanyProfile, ObligationMap } from '@/data/model'

const PROFILE_KEY = 'raizverde.profile.v1'
const STATUS_KEY = 'raizverde.obligations.v1'
const CHECKLIST_KEY = 'raizverde.checklist.v1'
const REQUESTS_KEY = 'raizverde.requests.v1'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable (private mode, etc.)
  }
}

export interface CotizacionRequest {
  id: string
  gestorId: string
  empresa: string
  contacto: string
  mensaje: string
  fecha: string
}

export function usePersistent<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        write(key, resolved)
        return resolved
      })
    },
    [key],
  )
  useEffect(() => {
    write(key, value)
  }, [key, value])
  return [value, set] as const
}

export function useProfile() {
  return usePersistent<CompanyProfile | null>(PROFILE_KEY, null)
}

export function useObligationStatus() {
  return usePersistent<ObligationMap>(STATUS_KEY, {})
}

export function useChecklistStatus() {
  return usePersistent<Record<string, boolean>>(CHECKLIST_KEY, {})
}

export function useCotizaciones() {
  return usePersistent<CotizacionRequest[]>(REQUESTS_KEY, [])
}
