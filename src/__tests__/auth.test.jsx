import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderAt } from './render'

describe('sign-in flow', () => {
  it('shows an error for an invalid email', async () => {
    renderAt('/login')
    await userEvent.type(screen.getByPlaceholderText('you@email.com'), 'not-an-email')
    await userEvent.click(screen.getByRole('button', { name: 'Continue with Email' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.')
  })

  it('signs an existing user in with their password', async () => {
    const router = renderAt('/login')
    await userEvent.type(screen.getByPlaceholderText('you@email.com'), 'aanya@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Continue with Email' }))
    expect(await screen.findByText('Enter your password')).toBeInTheDocument()
    await userEvent.type(screen.getByPlaceholderText('Enter your password'), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: 'Log In' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Incorrect password')
    await userEvent.clear(screen.getByPlaceholderText('Enter your password'))
    await userEvent.type(screen.getByPlaceholderText('Enter your password'), 'Password@123')
    await userEvent.click(screen.getByRole('button', { name: 'Log In' }))
    expect(await screen.findByText('Get paid for your time,', { exact: false })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/bookings')
  })

  it('creates a new account and completes the profile', async () => {
    renderAt('/login')
    await userEvent.type(screen.getByPlaceholderText('you@email.com'), 'new.creator@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Continue with Email' }))
    expect(await screen.findByText('Create a password')).toBeInTheDocument()
    await userEvent.type(screen.getByPlaceholderText('Create a password'), 'short')
    await userEvent.click(screen.getByRole('button', { name: 'Create Account' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await userEvent.type(screen.getByPlaceholderText('Create a password'), 'Strong#123')
    await userEvent.click(screen.getByRole('button', { name: 'Create Account' }))
    expect(await screen.findByText('Complete your profile')).toBeInTheDocument()
    const cont = screen.getByRole('button', { name: 'Continue' })
    expect(cont).toBeDisabled()
    await userEvent.type(screen.getByPlaceholderText('First name'), 'Neha')
    await userEvent.type(screen.getByPlaceholderText('Last name'), 'Verma')
    await userEvent.type(screen.getByPlaceholderText('Choose a username'), 'aanya')
    await userEvent.click(cont)
    expect(screen.getByRole('alert')).toHaveTextContent('already taken')
    await userEvent.type(screen.getByPlaceholderText('Choose a username'), '.new')
    expect(screen.getByText('creators.app/aanya.new')).toBeInTheDocument()
    await userEvent.click(cont)
    expect(await screen.findByText('Get paid for your time,', { exact: false })).toBeInTheDocument()
  })

  it('verifies a phone number with a one-time code', async () => {
    renderAt('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Use Mobile Number' }))
    await userEvent.type(screen.getByPlaceholderText('+91 00000 00000'), '9876543210')
    await userEvent.click(screen.getByRole('button', { name: 'Send Code' }))
    expect(await screen.findByText('We sent a 6-digit code to +91 98765 43210.')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Digit 1'), '111111')
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    expect(screen.getByRole('alert')).toHaveTextContent("That code didn't match")
    for (const [n, d] of [...'123456'].entries()) {
      const box = screen.getByLabelText('Digit ' + (n + 1))
      await userEvent.clear(box)
      await userEvent.type(box, d)
    }
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    expect(await screen.findByText('Complete your profile')).toBeInTheDocument()
  })

  it('walks through forgot password', async () => {
    renderAt('/login')
    await userEvent.type(screen.getByPlaceholderText('you@email.com'), 'aanya@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Continue with Email' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Forgot password?' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Send Reset Link' }))
    expect(await screen.findByText('Check your inbox')).toBeInTheDocument()
  })
})
