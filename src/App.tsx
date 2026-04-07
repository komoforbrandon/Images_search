import { useState } from 'react'
import './App.css'
import Routing from './Routes/routing'
import Sidebar from './components/sidebar'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { AppPreferencesProvider } from './context/appPreferences'

const queryClient = new QueryClient()
function App() {
  const [leftsidebar, setLeftsidebar] = useState<boolean>(true)
  return (
    <AppPreferencesProvider>
      <QueryClientProvider client={queryClient}>
        <div className="flex min-h-screen">
          <Sidebar
            isLeftbar={leftsidebar}
            changeIsLeftbar={(value) => setLeftsidebar(value)}
          />
          <Routing />
        </div>
      </QueryClientProvider>
    </AppPreferencesProvider>
  )
}

export default App
