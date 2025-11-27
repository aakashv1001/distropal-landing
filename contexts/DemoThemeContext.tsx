'use client'
import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface DemoThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const DemoThemeContext = createContext<DemoThemeContextType | undefined>(undefined)

export function DemoThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    // Only apply theme to demo container, not the whole document
    const demoContainer = document.querySelector('[data-demo-container]')
    if (demoContainer) {
      demoContainer.classList.remove('light', 'dark')
      demoContainer.classList.add(theme)
    }
  }, [theme, mounted])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <DemoThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </DemoThemeContext.Provider>
  )
}

export function useDemoTheme() {
  const context = useContext(DemoThemeContext)
  if (context === undefined) {
    throw new Error('useDemoTheme must be used within a DemoThemeProvider')
  }
  return context
}

