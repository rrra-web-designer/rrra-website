"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Phone } from "lucide-react"

interface Executive {
  id: string
  name: string
  position: string
  building: string
  email: string
  phone?: string
  linkedin?: string
  bio: string
  avatar?: string
  achievements: string[]
}

const executives: Executive[] = [
  {
    id: "president",
    name: "Sarah Chen",
    position: "President",
    building: "Glengarry House",
    email: "president@rrra.ca",
    phone: "+1 (613) 555-0101",
    linkedin: "sarah-chen-rrra",
    bio: "Leading RRRA initiatives to enhance student residence experience through community building and advocacy.",
    achievements: ["Mental Health Awareness Week", "Sustainability Initiative", "Cross-Cultural Events"],
    avatar: "/api/placeholder/100/100"
  },
  {
    id: "vp-internal",
    name: "Marcus Johnson",
    position: "VP Internal Affairs",
    building: "Lennox & Addington",
    email: "vpinternal@rrra.ca",
    bio: "Coordinating internal operations and ensuring smooth communication between residence councils.",
    achievements: ["Digital Communication Hub", "Council Training Program", "Resident Feedback System"],
    avatar: "/api/placeholder/100/100"
  },
  {
    id: "vp-external",
    name: "Priya Patel",
    position: "VP External Relations",
    building: "Lanark House",
    email: "vpexternal@rrra.ca",
    linkedin: "priya-patel-rrra",
    bio: "Building partnerships with university administration and external organizations for student benefit.",
    achievements: ["University Partnership Program", "Community Outreach Initiative", "Alumni Network"],
    avatar: "/api/placeholder/100/100"
  },
  {
    id: "treasurer",
    name: "David Kim",
    position: "Treasurer",
    building: "Grenville House",
    email: "treasurer@rrra.ca",
    bio: "Managing RRRA finances and ensuring transparent allocation of resources for student programs.",
    achievements: ["Budget Transparency Portal", "Emergency Fund Creation", "Cost-Saving Initiatives"],
    avatar: "/api/placeholder/100/100"
  }
]

function ExecutiveCard({ executive, index }: { executive: Executive; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className="h-full border-2 hover:border-primary/30 transition-all duration-300 overflow-hidden bg-gradient-to-br from-background to-muted/20">
        <CardContent className="p-6">
          {/* Header with Avatar and Basic Info */}
          <div className="flex items-center space-x-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Avatar className="w-16 h-16 border-2 border-primary/20">
                <AvatarImage src={executive.avatar} alt={executive.name} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                  {executive.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </motion.div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                {executive.name}
              </h3>
              <p className="text-sm font-medium text-primary">
                {executive.position}
              </p>
              <Badge variant="outline" className="text-xs mt-1">
                {executive.building}
              </Badge>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            {executive.bio}
          </p>

          {/* Achievements */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground mb-2">Key Achievements</h4>
            <div className="space-y-1">
              {executive.achievements.map((achievement, i) => (
                <motion.div
                  key={i}
                  className="flex items-center space-x-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + i * 0.1 }}
                >
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  <span className="text-xs text-muted-foreground">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Actions */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 min-w-0 group-hover:bg-primary/10 transition-colors duration-300"
              onClick={() => window.open(`mailto:${executive.email}`)}
            >
              <Mail className="h-3 w-3 mr-1" />
              Email
            </Button>
            
            {executive.phone && (
              <Button
                variant="outline"
                size="sm"
                className="group-hover:bg-primary/10 transition-colors duration-300"
                onClick={() => window.open(`tel:${executive.phone}`)}
              >
                <Phone className="h-3 w-3" />
              </Button>
            )}
            
            {executive.linkedin && (
              <Button
                variant="outline"
                size="sm"
                className="group-hover:bg-primary/10 transition-colors duration-300"
                onClick={() => window.open(`https://linkedin.com/in/${executive.linkedin}`)}
              >
                <Linkedin className="h-3 w-3" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function CouncilExecutives() {
  return (
    <section className="w-full py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            Leadership Team
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Your RRRA Executives
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Dedicated student leaders working to enhance your residence experience and represent your voice in university matters
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {executives.map((executive, index) => (
            <ExecutiveCard key={executive.id} executive={executive} index={index} />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-muted/50 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Want to Get Involved?
            </h3>
            <p className="text-muted-foreground mb-4">
              RRRA is always looking for passionate students to join our team and make a difference in residence life.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="default">
                Apply for Positions
              </Button>
              <Button variant="outline">
                Attend Council Meetings
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
