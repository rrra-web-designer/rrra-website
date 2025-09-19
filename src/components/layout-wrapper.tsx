"use client"

import { ReactNode } from "react"
import { Footer } from "@/components/footer"
import { useAppContext } from "@/context/app-context"
import { ApplePageTransition } from "@/components/apple-page-transition"

interface LayoutWrapperProps {
  children: ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { shouldShowIntro } = useAppContext()

  // If showing intro, render without page transition wrapper
  if (shouldShowIntro) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          {children}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <ApplePageTransition>
          {children}
        </ApplePageTransition>
      </main>
      <Footer />
    </div>
  )
}
