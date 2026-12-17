import { createContext, useContext } from 'react'

export const BookingsContext = createContext(null)
export const useBookings = () => useContext(BookingsContext)
