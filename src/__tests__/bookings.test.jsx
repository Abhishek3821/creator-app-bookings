import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderAt, signInAs } from './render'

describe('bookings', () => {
  it('sends signed-out visitors to sign in', async () => {
    renderAt('/bookings')
    expect(await screen.findByText('Welcome to Creators.app')).toBeInTheDocument()
  })

  it('goes from the intro to availability and saves hours', async () => {
    signInAs()
    const router = renderAt('/bookings')
    await userEvent.click(screen.getByRole('button', { name: /Set up bookings/ }))
    expect(await screen.findByText('Weekly hours')).toBeInTheDocument()
    const save = screen.getByRole('button', { name: 'Save availability' })
    expect(save).toBeDisabled()
    await userEvent.click(screen.getByLabelText('Sunday available'))
    expect(save).toBeEnabled()
    await userEvent.click(save)
    expect(await screen.findByText('Changes saved', {}, { timeout: 2000 })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Bookings/ }))
    expect(await screen.findByText('NEEDS YOUR RESPONSE')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/bookings')
  })

  it('asks before leaving availability with unsaved changes', async () => {
    signInAs()
    renderAt('/bookings/availability')
    await userEvent.click(await screen.findByLabelText('Sunday available'))
    await userEvent.click(screen.getByRole('button', { name: /Bookings/ }))
    expect(await screen.findByText('Save your changes?')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Keep editing' }))
    expect(screen.getByText('Weekly hours')).toBeInTheDocument()
  })

  it('adds unavailable days and warns about booked calls', async () => {
    signInAs()
    renderAt('/bookings/availability')
    await userEvent.click(await screen.findByRole('button', { name: 'Add unavailable days' }))
    const dialog = screen.getByRole('dialog')
    await userEvent.click(within(dialog).getByLabelText('Tuesday, October 20'))
    await userEvent.click(within(dialog).getByLabelText('Thursday, October 22'))
    expect(within(dialog).getByText(/3 days unavailable/)).toBeInTheDocument()
    expect(within(dialog).getByText('2 booked calls fall on these days')).toBeInTheDocument()
    await userEvent.type(within(dialog).getByLabelText(/Note for yourself/), 'Goa shoot')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Add unavailable days' }))
    expect(screen.getByText('Goa shoot')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save availability' })).toBeEnabled()
  })

  it('declines a request with undo, and accepts another', async () => {
    signInAs()
    renderAt('/bookings/calls')
    await userEvent.click(screen.getAllByRole('button', { name: 'Decline' })[0])
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Decline Priya’s request?')).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Decline request' }))
    expect(screen.getByText(/Priya is refunded ₹1,500/)).toBeInTheDocument()
    expect(screen.queryByText('Priya Sharma')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getByText('Priya Sharma')).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('button', { name: /View details/ })[1])
    const panel = screen.getByRole('dialog')
    expect(within(panel).getByText('Message from Rohan')).toBeInTheDocument()
    await userEvent.click(within(panel).getByRole('button', { name: 'Accept' }))
    expect(screen.getByText('Request accepted')).toBeInTheDocument()
  })
})
