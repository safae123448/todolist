import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { AppProvider } from './contexts/AppContext'
import { AudioProvider } from './contexts/AudioContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { Layout } from './components/layout'

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <NotificationProvider>
          <AudioProvider>
            <AppProvider>
              <Layout />
            </AppProvider>
          </AudioProvider>
        </NotificationProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App