import type { Metadata } from "next"
import "@fontsource-variable/geist"
import "@fontsource/barlow-condensed/latin-800.css"
import "./globals.css"
import "./residence.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer/footer"
import { SimpleFabChat } from "@/components/chat/SimpleFabChat"

export const metadata: Metadata = {
  title: { default: "RRRA | Rideau River Residence Association", template: "%s | RRRA" },
  description: "Explore residence events, House Games and resident support at Carleton University.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          themes={["light", "dark", "high-contrast"]}
          enableSystem={false}
        >
          <a className="skip" href="#content">
            Skip to content
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <SimpleFabChat />
        </ThemeProvider>
      </body>
    </html>
  )
}
