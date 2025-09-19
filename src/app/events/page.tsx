"use client"

import { Header } from "@/components/header"
import { EventsGallery } from "@/components/events-gallery"
import { PhotoSliderBackground } from "@/components/photo-slider-background"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users, Star, Trophy } from "lucide-react"

const upcomingEvents = [
  {
    id: "winter-formal-2025",
    title: "Winter Formal 2025",
    date: "February 14, 2025",
    time: "7:00 PM - 11:00 PM",
    location: "University Centre Ballroom",
    description: "Join us for an elegant evening of dancing, dining, and celebration.",
    category: "Formal",
    featured: true
  },
  {
    id: "study-break-finals",
    title: "Finals Study Break",
    date: "April 15, 2025",
    time: "2:00 PM - 6:00 PM",
    location: "All Residence Lounges",
    description: "Take a break from studying with free snacks, activities, and stress relief.",
    category: "Academic"
  },
  {
    id: "spring-cleanup",
    title: "Community Spring Cleanup",
    date: "April 22, 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Campus Grounds",
    description: "Help beautify our campus while earning volunteer hours.",
    category: "Community Service"
  }
]

const eventCategories = [
  {
    name: "Social Events",
    description: "Parties, mixers, and casual gatherings",
    icon: Users,
    count: "15+ per semester"
  },
  {
    name: "Academic Support",
    description: "Study groups, workshops, and finals support",
    icon: Clock,
    count: "10+ per semester"
  },
  {
    name: "Community Service",
    description: "Volunteer opportunities and charity drives",
    icon: Star,
    count: "5+ per semester"
  },
  {
    name: "Competitions",
    description: "Inter-residence competitions and tournaments",
    icon: Trophy,
    count: "8+ per year"
  }
]

// Events page background - auto-slider between disco party images
const heroImages = [
  "/disco-2.jpg", // Disco party with disco balls and vibrant lighting
  "/disco.jpg"    // Headphone party with DJ lights
]

export default function EventsPage() {
  return (
    <div className="bg-background">
      <Header />
      
      {/* Hero Section with Background */}
      <section className="relative container mx-auto px-4 py-16 md:py-24 overflow-hidden">
        {/* Background - show image slider */}
        <PhotoSliderBackground 
          images={heroImages}
          autoSlideInterval={6000}
          className="rounded-3xl"
        />
        
        {/* Hero Content with white text for visibility over photo */}
        <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-4 bg-white/10 text-white border-white/30 backdrop-blur-sm">
            Events & Programming
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
            Never A Dull
            <span className="block text-white drop-shadow-2xl">Moment</span>
            <span className="block drop-shadow-2xl">In Residence</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            From formal dances to study breaks, community service to competitions - 
            there's always something happening in our residence community.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upcoming Events
          </h2>
          <p className="text-xl text-muted-foreground">
            Mark your calendars for these exciting upcoming events
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <Card key={event.id} className={`border-2 hover:border-primary/30 transition-colors ${event.featured ? 'border-primary/50 bg-primary/5' : ''}`}>
              <CardContent className="p-6">
                {event.featured && (
                  <Badge className="mb-3 bg-primary text-primary-foreground">
                    Featured Event
                  </Badge>
                )}
                <Badge variant="outline" className="mb-3">
                  {event.category}
                </Badge>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {event.title}
                </h3>
                
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4">
                  {event.description}
                </p>
                
                <Button className="w-full">
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Event Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Types of Events
          </h2>
          <p className="text-xl text-muted-foreground">
            We organize a diverse range of events to cater to all interests
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card key={category.name} className="text-center border-2 hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {category.description}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {category.count}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Events Gallery */}
      <EventsGallery />

      {/* How to Get Involved */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Get Involved in Event Planning
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Event Planning Committee
                </h3>
                <p className="text-muted-foreground text-sm">
                  Join our team of volunteers who help plan and organize events throughout the year.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Suggest Events
                </h3>
                <p className="text-muted-foreground text-sm">
                  Have an idea for an event? We're always looking for new and creative event suggestions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Volunteer at Events
                </h3>
                <p className="text-muted-foreground text-sm">
                  Help make events successful by volunteering during setup, during events, or cleanup.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Join Event Committee
            </Button>
            <Button variant="outline" size="lg">
              Suggest an Event
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
