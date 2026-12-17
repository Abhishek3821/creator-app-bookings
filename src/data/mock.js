// Mock data used in place of a backend. Values follow the Figma frames.

export const MOCK_USERS = {
  'aanya@example.com': { password: 'Password@123', firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya' },
}
export const MOCK_OTP = '123456'
export const TAKEN_USERNAMES = ['aanya', 'creators', 'admin', 'karina']

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const INITIAL_HOURS = {
  Monday: { on: true, slots: [['10:00', '13:00'], ['15:00', '18:00']] },
  Tuesday: { on: true, slots: [['10:00', '13:00'], ['14:00', '18:00']] },
  Wednesday: { on: true, slots: [['10:00', '18:00']] },
  Thursday: { on: true, slots: [['11:00', '13:00'], ['14:00', '18:00']] },
  Friday: { on: true, slots: [['10:00', '16:00']] },
  Saturday: { on: true, slots: [['11:00', '14:00']] },
  Sunday: { on: false, slots: [] },
}

export const INITIAL_RULES = {
  breakBetween: '15 min',
  notice: '24 hours',
  bookUpTo: '30 days ahead',
}
export const RULE_OPTIONS = {
  breakBetween: ['No break', '5 min', '10 min', '15 min', '30 min'],
  notice: ['2 hours', '12 hours', '24 hours', '48 hours'],
  bookUpTo: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead'],
}

export const INITIAL_UNAVAILABLE = [
  { id: 'u1', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' },
]

export const INITIAL_REQUESTS = [
  {
    id: 'r1', audience: 'fans', name: 'Priya Sharma', first: 'Priya', initial: 'P', pronoun: 'her',
    handle: '@priya.wellness', history: 'First-time booking', since: 'Fan since Aug 2026',
    type: 'Video', duration: 30, price: 1500, respondIn: '22h',
    date: 'Thu, Oct 8', time: '4:00 – 4:30 PM', start: '4:00 PM',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    message: 'Excited to chat about my wellness routine — first time booking!',
    fullMessage: 'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
  },
  {
    id: 'r2', audience: 'fans', name: 'Rohan Mehta', first: 'Rohan', initial: 'R',
    handle: '@rohan.lifts', history: 'Booked 2 calls before', since: 'Fan since Mar 2026',
    type: 'Voice', duration: 15, price: 800, respondIn: '40h',
    date: 'Fri, Oct 9', time: '11:00 – 11:15 AM', start: '11:00 AM',
    message: 'Quick fitness Q&A, following up on your last reel.',
    fullMessage: 'Quick fitness Q&A, following up on your last reel.',
  },
  {
    id: 'r3', audience: 'brands', name: 'Zomato', first: 'Zomato', initial: 'Z',
    handle: 'Brand · Food delivery', history: 'Spoke with your AI agent', since: 'Brand',
    type: 'Video', duration: 30, price: 0, respondIn: '30h',
    date: 'Mon, Oct 12', time: '3:00 – 3:30 PM', start: '3:00 PM',
    message: 'Looking to plan a 3-reel campaign for our new launch in November.',
    fullMessage: 'Looking to plan a 3-reel campaign for our new launch in November. Budget is agreed with your AI agent.',
  },
  {
    id: 'r4', audience: 'brands', name: 'Lenskart', first: 'Lenskart', initial: 'L',
    handle: 'Brand · Eyewear', history: 'Spoke with your AI agent', since: 'Brand',
    type: 'Voice', duration: 15, price: 0, respondIn: '44h',
    date: 'Tue, Oct 13', time: '12:00 – 12:15 PM', start: '12:00 PM',
    message: 'Quick intro call about a barter collab for our new frames.',
    fullMessage: 'Quick intro call about a barter collab for our new frames.',
  },
]

export const INITIAL_UPCOMING = [
  { id: 'c1', name: 'Kabir Singh', initial: 'K', day: 'TODAY', date: '5', time: '4:00 – 4:30 PM', type: 'Video', duration: 30, price: 1500, startsIn: '2h 15m', today: true, start: '4:00 PM', opensAt: '3:50 PM' },
  { id: 'c2', name: 'Ananya Rao', initial: 'A', day: 'WED', date: '7', time: '6:00 – 6:15 PM', type: 'Voice', duration: 15, price: 800 },
  { id: 'c3', name: 'Meera Iyer', initial: 'M', day: 'SAT', date: '10', time: '12:00 – 12:30 PM', type: 'Video', duration: 30, price: 1500 },
]

// Booked calls that fall inside October 2026, used to warn when blocking days
export const BOOKED_CALLS = [
  { name: 'Ananya Rao', date: '2026-10-21', label: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { name: 'Mamaearth', date: '2026-10-22', label: 'Thu, Oct 22 · 2:00 PM · Video' },
]

export const formatINR = (n) => '₹' + n.toLocaleString('en-IN')

// 30-minute time options from 6:00 AM to 11:30 PM
export const TIME_OPTIONS = Array.from({ length: 36 }, (_, i) => {
  const mins = 6 * 60 + i * 30
  const h = Math.floor(mins / 60), m = mins % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
})

export function to12h(t, withPeriod = true) {
  const [h, m] = t.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hh = ((h + 11) % 12) + 1
  return `${hh}:${String(m).padStart(2, '0')}${withPeriod ? ' ' + period : ''}`
}

// "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share AM/PM (as in Figma)
export function formatSlot([a, b]) {
  const sameHalf = (Number(a.split(':')[0]) >= 12) === (Number(b.split(':')[0]) >= 12)
  return sameHalf ? `${to12h(a, false)} – ${to12h(b)}` : `${to12h(a)} – ${to12h(b)}`
}
