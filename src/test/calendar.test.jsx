import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ThemeProvider } from '../contexts/ThemeContext'
import { LanguageProvider } from '../contexts/LanguageContext'
import { AppProvider } from '../contexts/AppContext'
import { AudioProvider } from '../contexts/AudioContext'
import { NotificationProvider } from '../contexts/NotificationContext'
import { Calendar } from '../components/calendar/Calendar'

function Wrapper({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <NotificationProvider>
          <AudioProvider>
            <AppProvider>{children}</AppProvider>
          </AudioProvider>
        </NotificationProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

describe('Calendar', () => {
  it('creates an event', async () => {
    render(<Calendar />, { wrapper: Wrapper })
    fireEvent.click(screen.getAllByRole('button', { name: /Add Event/i })[0])
    const titleInput = await screen.findByPlaceholderText(/Event Title|Event title/i)
    fireEvent.change(titleInput, { target: { value: 'New event' } })
    const dialog = await screen.findByRole('dialog')
    const submit = within(dialog).getByRole('button', { name: /Add Event|Create Event|Save/i })
    fireEvent.click(submit)
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })
})