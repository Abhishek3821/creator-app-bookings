import { useEffect, useState } from 'react'
import { AuthContext } from './auth'

const KEY = 'creators.auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
  })
  const [draft, setDraft] = useState({ email: '', phone: '' })

  useEffect(() => {
    if (!user) return localStorage.removeItem(KEY)
    try {
      localStorage.setItem(KEY, JSON.stringify(user))
    } catch {
      localStorage.setItem(KEY, JSON.stringify({ ...user, photo: null }))
    }
  }, [user])

  const value = {
    user,
    draft,
    setDraft: (patch) => setDraft((d) => ({ ...d, ...patch })),
    signIn: (u) => setUser(u),
    signOut: () => setUser(null),
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
