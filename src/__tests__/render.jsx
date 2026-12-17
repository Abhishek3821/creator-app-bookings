import { render } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { routes } from '../routes'
import { AuthProvider } from '../context/AuthContext'
import { BookingsProvider } from '../context/BookingsContext'

export function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AuthProvider><BookingsProvider><RouterProvider router={router} /></BookingsProvider></AuthProvider>,
  )
  return router
}

export function signInAs(user = { email: 'aanya@example.com', firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya' }) {
  localStorage.setItem('creators.auth', JSON.stringify(user))
}
