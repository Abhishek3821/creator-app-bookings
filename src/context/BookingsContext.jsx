import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { INITIAL_HOURS, INITIAL_REQUESTS, INITIAL_RULES, INITIAL_UNAVAILABLE, INITIAL_UPCOMING } from '../data/mock'

const BookingsContext = createContext(null)
const KEY = 'creators.bookings'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}

export function BookingsProvider({ children }) {
  const [saved] = useState(load)
  const [setupDone, setSetupDone] = useState(saved.setupDone ?? false)
  const [hours, setHours] = useState(saved.hours ?? INITIAL_HOURS)
  const [rules, setRules] = useState(saved.rules ?? INITIAL_RULES)
  const [unavailable, setUnavailable] = useState(saved.unavailable ?? INITIAL_UNAVAILABLE)
  const [barter, setBarter] = useState(saved.barter ?? true)
  const [requests, setRequests] = useState(INITIAL_REQUESTS)
  const [upcoming, setUpcoming] = useState(INITIAL_UPCOMING)
  const [toast, setToast] = useState(null)
  const timer = useRef()

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ setupDone, hours, rules, unavailable, barter }))
  }, [setupDone, hours, rules, unavailable, barter])

  const showToast = useCallback((t) => {
    clearTimeout(timer.current)
    setToast(t)
    timer.current = setTimeout(() => setToast(null), t.duration ?? 5000)
  }, [])

  const acceptRequest = (id) => {
    const req = requests.find((r) => r.id === id)
    if (!req) return
    // Accepting gives this person the slot; other requests for the same time drop out
    setRequests((rs) => rs.filter((r) => r.id !== id))
    setUpcoming((u) => [...u, {
      id: 'c-' + id, name: req.name, initial: req.initial,
      day: req.date.slice(0, 3).toUpperCase(), date: req.date.split(' ').pop(),
      time: req.time, type: req.type, duration: req.duration, price: req.price,
    }])
    showToast({ title: 'Request accepted', sub: `${req.first}’s call is now in Upcoming.` })
  }

  const declineRequest = (id) => {
    const index = requests.findIndex((r) => r.id === id)
    const req = requests[index]
    if (!req) return
    setRequests((rs) => rs.filter((r) => r.id !== id))
    showToast({
      title: 'Request declined',
      sub: req.price ? `${req.first} is refunded ₹${req.price.toLocaleString('en-IN')}` : `${req.first} has been told`,
      undo: () => {
        setRequests((rs) => { const copy = [...rs]; copy.splice(index, 0, req); return copy })
        setToast(null)
      },
    })
  }

  const cancelCall = (id) => {
    const call = upcoming.find((c) => c.id === id)
    setUpcoming((u) => u.filter((c) => c.id !== id))
    if (call) showToast({ title: 'Call cancelled', sub: `${call.name.split(' ')[0]} gets your booking link to pick another time.` })
  }

  const value = {
    setupDone, setSetupDone, hours, setHours, rules, setRules, unavailable, setUnavailable,
    barter, setBarter, requests, upcoming, acceptRequest, declineRequest, cancelCall,
    toast, showToast, hideToast: () => setToast(null),
  }
  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>
}

export const useBookings = () => useContext(BookingsContext)
