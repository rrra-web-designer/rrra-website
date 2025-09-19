"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, 
  Calendar, 
  Camera, 
  Heart, 
  Phone, 
  MessageSquare, 
  FileText, 
  MapPin,
  Clock,
  ExternalLink
} from "lucide-react"

interface QuickAccessItem {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  action: string
  href: string
  gradient: string
  stats?: string
  badge?: string
  isExternal?: boolean
}

const quickAccessItems: QuickAccessItem[] = [
  {
    id: "contact",
    title: "Contact RRRA",
    description: "Get in touch with our team for questions, concerns, or feedback about residence life.",
    icon: Mail,
    action: "Contact Us",
    href: "mailto:info@rrra.ca",
    gradient: "from-blue-500/20 to-blue-600/5",
    stats: "24h Response Time",
    badge: "Always Available"
  },
  {
    id: "events",
    title: "Upcoming Events",
    description: "Stay updated on the latest residence events, activities, and community gatherings.",
    icon: Calendar,
    action: "View Calendar",
    href: "/events",
    gradient: "from-green-500/20 to-green-600/5",
    stats: "15+ Events/Month",
    badge: "Updated Daily"
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Join our volunteer program and make a positive impact in the residence community.",
    icon: Heart,
    action: "Sign Up",
    href: "/volunteer",
    gradient: "from-purple-500/20 to-purple-600/5",
    stats: "50+ Opportunities",
  },
  {
    id: "photos",
    title: "Photo Gallery",
    description: "Browse photos from recent events and see the vibrant life in our residences.",
    icon: Camera,
    action: "Browse Photos",
    href: "/gallery",
    gradient: "from-orange-500/20 to-orange-600/5",
    stats: "500+ Photos"
  },
  {
    id: "emergency",
    title: "Emergency Contact",
    description: "24/7 emergency contact information for urgent residence-related issues.",
    icon: Phone,
    action: "Emergency Info",
    href: "tel:+1-613-555-0199",
    gradient: "from-red-500/20 to-red-600/5",
    badge: "24/7 Available"
  },
  {
    id: "feedback",
    title: "Submit Feedback",
    description: "Share your thoughts and suggestions to help us improve residence services.",
    icon: MessageSquare,
    action: "Give Feedback",
    href: "/feedback",
    gradient: "from-teal-500/20 to-teal-600/5",
    stats: "Anonymous Option"
  },
  {
    id: "resources",
    title: "Residence Resources",
    description: "Access important documents, policies, and resources for residence living.",
    icon: FileText,
    action: "View Resources",
    href: "/resources",
    gradient: "from-indigo-500/20 to-indigo-600/5",
    stats: "50+ Documents"
  },
  {
    id: "map",
    title: "Campus Map",
    description: "Interactive campus map with residence locations and important facilities.",
    icon: MapPin,
    action: "View Map",
    href: "/map",
    gradient: "from-cyan-500/20 to-cyan-600/5",
    badge: "Interactive"
  }
]

function QuickAccessCard({ item, index }: { item: QuickAccessItem; index: number }) {
  const IconComponent = item.icon

  function handleClick() {
    if (item.href.startsWith('mailto:') || item.href.startsWith('tel:')) {
      window.open(item.href)
    } else if (item.isExternal) {
      window.open(item.href, '_blank')
    } else {
      // Navigate to internal route (would use Next.js router in real app)
      console.log(`Navigate to ${item.href}`)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group cursor-pointer"
      onClick={handleClick}
    >
      <Card className={`h-full bg-gradient-to-br ${item.gradient} border-2 hover:border-primary/30 transition-all duration-300 overflow-hidden relative`}>
        <CardContent className="p-6 h-full flex flex-col">
          {/* Badge */}
          {item.badge && (
            <motion.div
              className="absolute top-3 right-3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Badge variant="secondary" className="text-xs bg-background/90">
                {item.badge}
              </Badge>
            </motion.div>
          )}

          {/* Icon */}
          <motion.div
            className="w-14 h-14 bg-background/80 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors duration-300"
            whileHover={{ rotate: 5, scale: 1.05 }}
          >
            <IconComponent className="h-7 w-7 text-primary transition-colors duration-300" />
          </motion.div>

          {/* Content */}
          <div className="flex-1 space-y-3">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {item.description}
            </p>
            
            {/* Stats */}
            {item.stats && (
              <div className="text-xs font-medium text-primary flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{item.stats}</span>
              </div>
            )}
          </div>

          {/* Action Button */}
          <motion.div
            className="mt-4"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <Button 
              variant="ghost" 
              className="w-full justify-between group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 text-sm"
            >
              {item.action}
              <ExternalLink className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>

          {/* Hover Effect Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function QuickAccessGrid() {
  return (
    <section className="w-full py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            Quick Access
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Essential Services & Resources
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need for residence life at your fingertips - from emergency contacts to event information
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickAccessItems.map((item, index) => (
            <QuickAccessCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-muted/50 to-background rounded-lg p-6 max-w-3xl mx-auto border">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Need Help Finding Something?
            </h3>
            <p className="text-muted-foreground mb-4">
              Can't find what you're looking for? Our residence support team is here to help you navigate any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="default" onClick={() => window.open('mailto:help@rrra.ca')}>
                <Mail className="h-4 w-4 mr-2" />
                Email Support
              </Button>
              <Button variant="outline" onClick={() => window.open('/contact')}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Live Chat
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
