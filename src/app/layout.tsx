import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Footer } from "@/components/footer";
import { AppProvider } from "@/context/app-context";
import { LayoutWrapper } from "@/components/layout-wrapper";
import { SimpleFabChat } from "@/components/chat/SimpleFabChat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RRRA - Rideau River Residence Association",
  description: "Welcome to RRRA - Your gateway to residence resources and community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          themes={["light", "dark", "high-contrast"]}
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <AppProvider>
            <LayoutWrapper>
              {children}
            </LayoutWrapper>
            <SimpleFabChat />
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
