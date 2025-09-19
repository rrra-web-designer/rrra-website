"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { Users, Newspaper } from "lucide-react"
import React, { useState, useEffect } from "react"

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-nav-hover/10 hover:text-foreground focus:bg-nav-hover/10 focus:text-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none flex items-center">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground flex items-center">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"

export function Header() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return (
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          {/* RRRA Logo */}
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <div className="bg-primary px-3 py-2 rounded-md">
              <div className="flex gap-0 text-2xl font-bold tracking-tighter text-primary-foreground">
                <span>RR</span>
                <span>RA</span>
              </div>
            </div>
          </Link>
          {/* Spacer to push navigation to the right */}
          <div className="flex-1"></div>
          {/* Simple loading state for navigation */}
          <div className="flex items-center space-x-4">
            <div className="h-8 w-48 bg-muted animate-pulse rounded"></div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* RRRA Logo */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <div className="bg-primary px-3 py-2 rounded-md">
            <div className="flex gap-0 text-2xl font-bold tracking-tighter text-primary-foreground">
              <span>RR</span>
              <span>RA</span>
            </div>
          </div>
        </Link>

        {/* Spacer to push navigation to the right */}
        <div className="flex-1"></div>

        {/* Navigation and Theme Toggle */}
        <div className="flex items-center space-x-4">
          <NavigationMenu className="hidden md:flex" viewport={true}>
            <NavigationMenuList>
              <NavigationMenuItem key="about">
                <NavigationMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground hover:!bg-nav-hover/10 data-[state=open]:!bg-nav-hover/10 focus:!bg-nav-hover/10">
                  About
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md hover:!bg-nav-hover/10 hover:!bg-none focus:!bg-nav-hover/10 focus:!bg-none transition-all"
                          href="/about"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            About RRRA
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Learn about our mission, vision, and how we serve the residence community.
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </div>
                    <ListItem href="/about/executives" title="Executives">
                      <Users className="mr-2 h-4 w-4" />
                      Meet our leadership team and schedule appointments
                    </ListItem>
                    <ListItem href="/about/news" title="News & Updates">
                      <Newspaper className="mr-2 h-4 w-4" />
                      Latest RRRA news, announcements, and updates
                    </ListItem>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem key="events">
                <NavigationMenuLink 
                  href="/events"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-nav-hover/10 hover:text-foreground focus:bg-nav-hover/10 focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-nav-hover/20 data-[state=open]:bg-nav-hover/20"
                >
                  Events
                </NavigationMenuLink>
              </NavigationMenuItem>
              
              <NavigationMenuItem key="resources">
                <NavigationMenuLink 
                  href="/resources"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-nav-hover/10 hover:text-foreground focus:bg-nav-hover/10 focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-nav-hover/20 data-[state=open]:bg-nav-hover/20"
                >
                  Resources
                </NavigationMenuLink>
              </NavigationMenuItem>
              
              <NavigationMenuItem key="council">
                <NavigationMenuLink 
                  href="/council"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-nav-hover/10 hover:text-foreground focus:bg-nav-hover/10 focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-nav-hover/20 data-[state=open]:bg-nav-hover/20"
                >
                  Council
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}