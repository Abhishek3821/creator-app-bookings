import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)
const KEY = 'creators.auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
  })
  // Details collected while moving through the sign-in steps
  const [draft, setDraft] = useState({ email: '', phone: '', isNew: false })

  useEffect(() => {
    if (user) localStorage.setItem(KEY, JSON.stringify(user))
    else localStorage.removeItem(KEY)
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

export const useAuth = () => useContext(AuthContext)
