"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { usePathname } from "next/navigation"

interface AppContextType {
  shouldShowIntro: boolean
  setShouldShowIntro: (show: boolean) => void
  isTransitioning: boolean
  setIsTransitioning: (transitioning: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider")
  }
  return context
}

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const pathname = usePathname()
  const [shouldShowIntro, setShouldShowIntro] = useState(() => {
    // Initialize based on pathname to prevent hydration issues
    if (typeof window === "undefined") return false // SSR
    return pathname === "/"
  })
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    // Set intro state based on pathname
    if (pathname === "/") {
      setShouldShowIntro(true)
    } else {
      setShouldShowIntro(false)
    }
  }, [pathname])

  // Show blank loading state until mounted for home page
  if (!isMounted && pathname === "/") {
    return (
      <div className="fixed inset-0 z-50 bg-background" />
    )
  }

  return (
    <AppContext.Provider
      value={{
        shouldShowIntro,
        setShouldShowIntro,
        isTransitioning,
        setIsTransitioning,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
