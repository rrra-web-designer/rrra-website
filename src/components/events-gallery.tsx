"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Calendar, MapPin, Users, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react"

interface Event {
  id: string
  title: string
  date: string
  location: string
  attendees: number
  category: string
  images: string[]
  description: string
  highlights: string[]
}

const events: Event[] = [
  // Featured Vintage Poster Events - Top Priority
  {
    id: "cinema-night-festival",
    title: "Cinema Night Film Festival",
    date: "March 22, 2025",
    location: "Glengarry Common Room",
    attendees: 150,
    category: "Entertainment",
    images: [
      "/cinema.jpg", // Cinema Night Film Festival vintage poster
      "/cinema.jpg"
    ],
    description: "Step back in time with our vintage cinema experience! Featuring classic films, retro movie snacks, and an authentic film festival atmosphere. Established 2008 - always top movies for our residence community.",
    highlights: ["Classic Film Screenings", "Vintage Popcorn & Snacks", "Film Trivia Contest", "Retro Photo Booth", "Movie Memorabilia Display"]
  },
  {
    id: "disco-fever-saturday",
    title: "The Disco Fever - Saturday Night",
    date: "February 14, 2025",
    location: "University Centre Ballroom",
    attendees: 320,
    category: "Social",
    images: [
      "/disco fever.jpg", // Disco Fever Saturday Night vintage poster
      "/disco fever.jpg"
    ],
    description: "One night only! Get on the floor and dance like there's no tomorrow! Will you survive the disco fever? Symptoms include: unlimited fun, groovy dancing, and an unforgettable Saturday night experience.",
    highlights: ["Live DJ Spinning Classic Disco", "Disco Ball Light Show", "70s Costume Contest", "Retro Cocktails", "Dance Floor All Night"]
  },
  {
    id: "hot-stuff-disco-party",
    title: "Hot Stuff - Classic Disco Dance Party",
    date: "May 3, 2025",
    location: "The Birdhouse",
    attendees: 200,
    category: "Social",
    images: [
      "/disco-dance.jpg", // Hot Stuff Classic Disco Dance Party vintage poster
      "/disco-dance.jpg"
    ],
    description: "Get ready for the hottest disco dance party of the year! Featuring DJs Sofieshan & Shypervert spinning classic disco hits. Advanced tickets $10 (plus fees) - don't miss this retro extravaganza at 10:30pm!",
    highlights: ["Featured DJs: Sofieshan & Shypervert", "Classic Vinyl Sets", "Retro Dance Floor", "Late Night Vibes", "Limited Edition Tickets"]
  },
  // Regular Events
  {
    id: "welcome-week-2024",
    title: "Welcome Week 2024",
    date: "September 3-7, 2024",
    location: "All Residences",
    attendees: 450,
    category: "Orientation",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ],
    description: "A week-long celebration welcoming new residents with activities, tours, and community building events.",
    highlights: ["Ice Breaker Games", "Campus Tours", "Residence Olympics", "Welcome BBQ"]
  },
  {
    id: "halloween-bash",
    title: "Halloween Costume Bash",
    date: "October 31, 2024",
    location: "Glengarry Common Room",
    attendees: 280,
    category: "Social",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ],
    description: "Annual Halloween party with costume contest, spooky decorations, and themed activities.",
    highlights: ["Costume Contest", "Pumpkin Carving", "Horror Movie Marathon", "Themed Snacks"]
  },
  {
    id: "winter-formal",
    title: "Winter Formal Dance",
    date: "December 8, 2024",
    location: "University Centre Ballroom",
    attendees: 320,
    category: "Formal",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ],
    description: "Elegant evening of dancing, dining, and celebration to close out the fall semester.",
    highlights: ["Live DJ", "Three-Course Dinner", "Photo Booth", "Awards Ceremony"]
  },
  {
    id: "charity-drive",
    title: "Annual Charity Drive",
    date: "November 15-22, 2024",
    location: "All Residence Lobbies",
    attendees: 180,
    category: "Community Service",
    images: [
      "/api/placeholder/400/300"
    ],
    description: "Week-long charity collection drive supporting local food banks and community organizations.",
    highlights: ["Food Collection", "Clothing Drive", "Volunteer Recognition", "Community Impact"]
  },
  {
    id: "study-break",
    title: "Finals Study Break",
    date: "April 10, 2024",
    location: "Library Study Spaces",
    attendees: 200,
    category: "Academic",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ],
    description: "Stress-relief activities and refreshments during finals period to support student wellbeing.",
    highlights: ["Free Coffee & Snacks", "Therapy Dogs", "Meditation Session", "Study Groups"]
  },
  {
    id: "spring-carnival",
    title: "Spring Carnival",
    date: "May 15, 2024",
    location: "Residence Quad",
    attendees: 400,
    category: "Festival",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ],
    description: "Outdoor festival celebrating the end of the academic year with games, food, and entertainment.",
    highlights: ["Carnival Games", "Live Music", "Food Trucks", "Photo Contest"]
  }
]

const categories = ["All", "Orientation", "Social", "Formal", "Community Service", "Academic", "Festival", "Entertainment"]

function EventCard({ event, onClick }: { event: Event; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <Card className="overflow-hidden border-2 hover:border-primary/30 transition-all duration-300 bg-gradient-to-br from-background to-muted/10">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={event.images[0]}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-background/90">
              {event.category}
            </Badge>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center space-x-1 text-white text-sm">
            <Users className="h-4 w-4" />
            <span>{event.attendees}</span>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
            {event.title}
          </h3>
          
          <div className="space-y-2 text-sm text-muted-foreground mb-3">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{event.location}</span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {event.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4 text-muted-foreground group-hover:text-red-500 transition-colors duration-300" />
              <Share2 className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </div>
            <span className="text-xs text-primary font-medium">
              View Details →
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function EventModal({ event, isOpen, onClose }: { 
  event: Event | null; 
  isOpen: boolean; 
  onClose: () => void 
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!event) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          {/* Image Carousel */}
          <div className="relative">
            <div className="aspect-video relative overflow-hidden rounded-lg">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={event.images[currentImageIndex]}
                  alt={`${event.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
              
              {event.images.length > 1 && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80"
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === 0 ? event.images.length - 1 : prev - 1
                    )}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80"
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === event.images.length - 1 ? 0 : prev + 1
                    )}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
            
            {event.images.length > 1 && (
              <div className="flex justify-center space-x-2 mt-4">
                {event.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                      index === currentImageIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Event Details */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">{event.title}</h2>
                <Badge variant="outline" className="mb-3">{event.category}</Badge>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">{event.attendees} attendees</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{event.location}</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {event.description}
            </p>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Event Highlights</h3>
              <div className="grid grid-cols-2 gap-2">
                {event.highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function EventsGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredEvents = events.filter(event => 
    selectedCategory === "All" || event.category === selectedCategory
  )

  function handleEventClick(event: Event) {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            Events & Activities
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            RRRA Events Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the vibrant community life through our events, activities, and memorable moments
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence>
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <EventCard 
                  event={event} 
                  onClick={() => handleEventClick(event)} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Event Modal */}
        <EventModal
          event={selectedEvent}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Have an Event Idea?
            </h3>
            <p className="text-muted-foreground mb-6">
              We're always looking for creative event ideas to bring our community together. Share your suggestions with the RRRA team!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="default">
                Propose an Event
              </Button>
              <Button variant="outline">
                Join Event Planning
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
