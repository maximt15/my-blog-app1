import { createContext, useState, ReactNode } from 'react'

interface AppContextType {
  loading: boolean
  setLoading: (v: boolean) => void
  error: string | null
  setError: (v: string | null) => void
}

export const AppContext = createContext<AppContextType>({
  loading: false,
  setLoading: () => {},
  error: null,
  setError: () => {}
})

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <AppContext.Provider value={{ loading, setLoading, error, setError }}>
      {children}
    </AppContext.Provider>
  )
}
