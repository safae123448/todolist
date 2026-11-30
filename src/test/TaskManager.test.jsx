import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { ThemeProvider } from '../contexts/ThemeContext'
import { LanguageProvider } from '../contexts/LanguageContext'
import { AppProvider } from '../contexts/AppContext'
import { AudioProvider } from '../contexts/AudioContext'
import { NotificationProvider } from '../contexts/NotificationContext'
import { TaskManager } from '../components/tasks/TaskManager'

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

describe('TaskManager', () => {
  it('creates a task and shows it', async () => {
    render(<TaskManager />, { wrapper: Wrapper })
    fireEvent.click(screen.getAllByRole('button', { name: /Add Task/i })[0])
    const input = await screen.findByPlaceholderText(/Task title/i)
    fireEvent.change(input, { target: { value: 'My new task' } })
    const submit = screen.getAllByRole('button', { name: /Create Task|Save/i })[0]
    fireEvent.click(submit)
    await waitFor(() => {
      expect(screen.getByText('My new task')).toBeInTheDocument()
    })
  })
})