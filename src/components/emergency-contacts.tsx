"use client"

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet"
import { Phone, Headphones, Home, HeartPulse } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const emergencyCards = [
  {
    label: "Emergency & Security",
    value: "(613) 520-4444",
    href: "tel:+16135204444",
    icon: Phone,
    description: "24/7 campus security and emergency response"
  },
  {
    label: "Residence Desk",
    value: "(613) 520-5609",
    href: "tel:+16135205609",
    icon: Headphones,
    description: "Front desk support and general inquiries"
  },
  {
    label: "RRRA Office (Teraanga Commons)",
    value: "Visit office",
    href: "/about#office",
    icon: Home,
    description: "In-person support and administration"
  },
  {
    label: "Mental Health Support",
    value: "24/7 line",
    href: "https://wellness.carleton.ca/get-help-now/",
    icon: HeartPulse,
    description: "Crisis support and mental health resources"
  }
]

export function EmergencyContacts() {
  return (
    <section 
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 bg-background"
      aria-labelledby="emergency-contacts-title"
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Phone className="h-8 w-8 text-primary" />
          </div>
          <h2 
            id="emergency-contacts-title"
            className="text-3xl md:text-4xl font-bold text-foreground"
          >
            Emergency Contacts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Keep these important contacts handy for emergencies and urgent support
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {emergencyCards.map((card) => {
            const IconComponent = card.icon
            const isPhoneLink = card.href.startsWith("tel:")
            
            return (
              <Card 
                key={card.label}
                className="group relative overflow-hidden bg-card border-2 border-border hover:border-primary/30 transition-all duration-300 rounded-2xl shadow-md hover:shadow-lg"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-card-foreground leading-tight">
                      {card.label}
                    </h3>
                    
                    <div className="space-y-2">
                      <p className={`text-lg font-mono ${isPhoneLink ? "text-primary" : "text-card-foreground"} font-medium`}>
                        {card.value}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground border-0 rounded-xl font-medium transition-all duration-300 min-h-[44px]"
                  >
                    <a 
                      href={card.href}
                      aria-label={`${isPhoneLink ? "Call" : "Visit"} ${card.label} - ${card.description}`}
                      className="flex items-center justify-center gap-2"
                    >
                      <IconComponent className="h-4 w-4" />
                      {isPhoneLink ? "Call Now" : "Get Help"}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Support Drawer CTA */}
        <div className="text-center pt-8">
          <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Need immediate assistance?
            </h3>
            <p className="text-muted-foreground mb-6">
              Access our comprehensive support resources and contact information
            </p>
            <Sheet>
            <SheetTrigger asChild>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground border-0 rounded-xl font-medium transition-all duration-300 min-h-[48px] px-8"
            >
              <Phone className="h-5 w-5 mr-2" />
              Open Support Drawer
            </Button>
            </SheetTrigger>
            <SheetContent className="p-6" aria-describedby={undefined}>
              <SheetTitle>Emergency contacts</SheetTitle>
              {emergencyCards.map(card => <a className="py-3 underline" href={card.href} key={card.label}>{card.label} · {card.value}</a>)}
            </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </section>
  )
}
