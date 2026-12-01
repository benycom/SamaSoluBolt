import { createContext, useContext } from 'react'
import type { PreviewKind } from '../data/catalogue'

export interface PreviewRequest {
  slug: string
  kind?: PreviewKind
  title: string
  startPage?: number
}

interface PreviewContextValue {
  openPreview: (request: PreviewRequest) => void
}

export const PreviewContext = createContext<PreviewContextValue | null>(null)

export function usePreview() {
  const value = useContext(PreviewContext)
  if (!value) throw new Error('usePreview doit être utilisé dans PreviewProvider')
  return value
}
