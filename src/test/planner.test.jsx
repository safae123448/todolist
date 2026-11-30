import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ThemeProvider } from '../contexts/ThemeContext'
import { LanguageProvider } from '../contexts/LanguageContext'
import { AppProvider } from '../contexts/AppContext'
import { AudioProvider } from '../contexts/AudioContext'
import { NotificationProvider } from '../contexts/NotificationContext'
import { DailyPlanner } from '../components/planner/DailyPlanner'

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

describe('DailyPlanner', () => {
  it('creates a time block', async () => {
    render(<DailyPlanner />, { wrapper: Wrapper })
    const addBtn = screen.getAllByRole('button', { name: /Add Block|Add/i })[0]
    fireEvent.click(addBtn)
    const titleInput = await screen.findByPlaceholderText(/Title/i)
    fireEvent.change(titleInput, { target: { value: 'New block' } })
    const submit = screen.getAllByRole('button', { name: /Create Block|Save/i })[0]
    fireEvent.click(submit)
    await waitFor(() => {
      expect(screen.getByText('New block')).toBeInTheDocument()
    })
  })
})