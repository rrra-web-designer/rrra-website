"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Camera, Heart, MessageCircle } from "lucide-react"

interface CTACard {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  action: string
  gradient: string
  badge?: string
  stats?: string
}

const ctaCards: CTACard[] = [
  {
    id: "join-team",
    title: "Join Our Team",
    description: "Become part of the RRRA community and make a difference in residence life.",
    icon: Users,
    action: "Apply Now",
    gradient: "from-primary/20 to-primary/5",
    badge: "Always Open",
    stats: "200+ Active Members"
  },
  {
    id: "council",
    title: "RRRA Council",
    description: "Meet your elected representatives working to improve your residence experience.",
    icon: MessageCircle,
    action: "Meet the Council",
    gradient: "from-blue-500/20 to-blue-500/5",
    stats: "12 Council Members"
  },
  {
    id: "events",
    title: "Events Gallery",
    description: "Explore photos from past events and see what makes our community special.",
    icon: Camera,
    action: "View Gallery",
    gradient: "from-green-500/20 to-green-500/5",
    badge: "Updated Weekly",
    stats: "500+ Photos"
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Give back to the community and gain valuable leadership experience.",
    icon: Heart,
    action: "Get Involved",
    gradient: "from-purple-500/20 to-purple-500/5",
    stats: "50+ Opportunities"
  }
]

function CTACard({ card, index }: { card: CTACard; index: number }) {
  const IconComponent = card.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group"
    >
      <Card className={`h-full bg-gradient-to-br ${card.gradient} border-2 hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden relative`}>
        <CardContent className="p-6 h-full flex flex-col">
          {/* Badge */}
          {card.badge && (
            <motion.div
              className="absolute top-4 right-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Badge variant="secondary" className="text-xs bg-background/80">
                {card.badge}
              </Badge>
            </motion.div>
          )}

          {/* Icon */}
          <motion.div
            className="w-16 h-16 bg-background/80 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors duration-300"
            whileHover={{ rotate: 5, scale: 1.05 }}
          >
            <IconComponent className="h-8 w-8 text-primary group-hover:text-primary transition-colors duration-300" />
          </motion.div>

          {/* Content */}
          <div className="flex-1 space-y-3">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {card.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {card.description}
            </p>
            
            {/* Stats */}
            {card.stats && (
              <div className="text-sm font-medium text-primary">
                {card.stats}
              </div>
            )}
          </div>

          {/* Action Button */}
          <motion.div
            className="mt-6"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <Button 
              variant="ghost" 
              className="w-full justify-between group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300"
            >
              {card.action}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>

          {/* Floating Particles Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/30 rounded-full"
                style={{
                  left: `${20 + i * 30}%`,
                  top: `${10 + i * 20}%`,
                }}
                animate={{
                  y: [-10, -20, -10],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function InteractiveCTACards() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Involved with RRRA
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover ways to connect, contribute, and be part of our vibrant residence community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ctaCards.map((card, index) => (
            <CTACard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
