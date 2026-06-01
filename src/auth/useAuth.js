import { useState, useEffect, useCallback } from 'react'
import { sha256Hex } from './hashPassword.js'

const STORAGE_KEY = 'ledger:mode'

function readStoredMode() {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY)
    if (v === 'public' || v === 'real') return v
  } catch {}
  return null
}

export function useAuth() {
  const [mode, setMode] = useState(readStoredMode)

  useEffect(() => {
    try {
      if (mode) sessionStorage.setItem(STORAGE_KEY, mode)
      else sessionStorage.removeItem(STORAGE_KEY)
    } catch {}
  }, [mode])

  const tryLogin = useCallback(async password => {
    const hash = await sha256Hex(password)
    // Demo build: built-in passwords so the showcase runs with zero config.
    //   EVERYDAY login  → "Vinod@123"   → normal "Personal" account
    //   SECRET login    → "Vinod@4115"  → hidden "Private" account (not shown anywhere)
    // The login screen looks identical for both; nothing hints the hidden one exists.
    const EVERYDAY_HASH = 'c1bc2b8ba977a571054dc1e29d86170b28ea90482b84d3f4d067984996c73bc0' // "Vinod@123"
    const SECRET_HASH   = 'f6715d1b7000c8c5fe724f54c3514019f75cbc002e3673d1c3ed99a1fac6ef7b' // "Vinod@4115"
    if (hash === EVERYDAY_HASH) { setMode('public'); return 'public' }
    if (hash === SECRET_HASH)   { setMode('real');   return 'real' }
    return null
  }, [])

  const logout = useCallback(() => {
    try { sessionStorage.removeItem(STORAGE_KEY) } catch {}
    setMode(null)
  }, [])

  return { mode, tryLogin, logout }
}
