// ─────────────────────────────────────────────────────────────────────────────
// Demo build: Google Sheets sync has been removed.
// This is a local-only stub that preserves the useSync() API so the rest of the
// UI (SyncStatusBadge, etc.) keeps working without any network/sheet links.
// All data lives in AppContext + localStorage only.
// ─────────────────────────────────────────────────────────────────────────────
import { createContext, useContext, useMemo } from 'react'

const SyncContext = createContext(null)

export function SyncProvider({ children }) {
  const value = useMemo(
    () => ({
      status: 'demo',
      lastSyncAt: null,
      error: null,
      syncNow: () => {},
      configured: false
    }),
    []
  )
  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>
}

export function useSync() {
  const ctx = useContext(SyncContext)
  if (!ctx) throw new Error('useSync must be used within SyncProvider')
  return ctx
}
