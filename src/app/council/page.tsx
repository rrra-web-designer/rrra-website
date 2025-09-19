"use client"

import { Header } from "@/components/header"
import { CouncilExecutives } from "@/components/council-executives"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  Vote, 
  FileText, 
  Clock,
  MapPin,
  Mail,
  Megaphone
} from "lucide-react"

const councilMeetings = [
  {
    date: "February 15, 2025",
    time: "7:00 PM",
    location: "Glengarry Common Room",
    agenda: ["Budget Review", "Spring Events Planning", "Residence Policy Updates", "Student Concerns"]
  },
  {
    date: "March 15, 2025",
    time: "7:00 PM",
    location: "Lennox & Addington Lounge",
    agenda: ["Mid-term Feedback", "Safety Committee Report", "New Initiative Proposals"]
  },
  {
    date: "April 15, 2025",
    time: "7:00 PM",
    location: "Lanark House Study Room",
    agenda: ["End of Year Planning", "Executive Elections", "Summer Programming"]
  }
]

const councilStructure = [
  {
    title: "Executive Team",
    description: "Elected leadership responsible for overall direction and operations",
    members: "4 executives",
    roles: ["President", "VP Internal Affairs", "VP External Relations", "Treasurer"]
  },
  {
    title: "House Representatives",
    description: "Student representatives from each residence building",
    members: "6 representatives",
    roles: ["Glengarry Rep", "Lennox & Addington Rep", "Lanark Rep", "Grenville Rep", "Prescott Rep", "Russell Rep"]
  },
  {
    title: "Committee Chairs",
    description: "Students leading specific committees and initiatives",
    members: "5+ chairs",
    roles: ["Events Committee", "Academic Committee", "Wellness Committee", "Sustainability Committee", "Safety Committee"]
  }
]

const howToGetInvolved = [
  {
    title: "Attend Council Meetings",
    description: "All residence students are welcome to attend monthly council meetings to voice concerns and stay informed.",
    icon: Calendar,
    action: "View Meeting Schedule"
  },
  {
    title: "Run for Representative",
    description: "Represent your residence building by running for house representative or executive positions.",
    icon: Vote,
    action: "Learn About Elections"
  },
  {
    title: "Join a Committee",
    description: "Participate in specific committees focused on events, academics, wellness, or other important areas.",
    icon: Users,
    action: "Explore Committees"
  },
  {
    title: "Submit Proposals",
    description: "Have an idea for improving residence life? Submit a proposal to the council for consideration.",
    icon: FileText,
    action: "Submit Proposal"
  }
]

export default function CouncilPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            RRRA Council
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Your Voice In
            <span className="block text-primary">Residence</span>
            <span className="block">Government</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The RRRA Council represents all residence students, advocating for your needs 
            and working to improve your residence experience.
          </p>
        </div>
      </section>

      {/* Council Structure */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How Council Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Understanding the structure and roles within RRRA Council
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {councilStructure.map((structure, index) => (
            <Card key={index} className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">{structure.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-4">{structure.description}</p>
                
                <Badge variant="outline" className="mb-4">
                  {structure.members}
                </Badge>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Key Roles:</h4>
                  <div className="space-y-1">
                    {structure.roles.map((role, roleIndex) => (
                      <div key={roleIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Council Executives */}
      <CouncilExecutives />

      {/* Upcoming Meetings */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upcoming Council Meetings
          </h2>
          <p className="text-xl text-muted-foreground">
            All residence students are welcome to attend and participate
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {councilMeetings.map((meeting, index) => (
            <Card key={index} className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 mb-4">
                      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-foreground">{meeting.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">{meeting.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">{meeting.location}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Agenda Items:</h4>
                      <div className="flex flex-wrap gap-2">
                        {meeting.agenda.map((item, itemIndex) => (
                          <Badge key={itemIndex} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 lg:mt-0 lg:ml-6">
                    <Button variant="outline">
                      Add to Calendar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <div className="bg-primary/5 rounded-lg p-6 max-w-2xl mx-auto">
            <Megaphone className="h-8 w-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Have Something to Discuss?
            </h3>
            <p className="text-muted-foreground mb-4">
              Want to bring an issue or suggestion to the council? Contact us before the meeting 
              to have your item added to the agenda.
            </p>
            <Button>
              Contact Council
            </Button>
          </div>
        </div>
      </section>

      {/* How to Get Involved */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Involved in Council
          </h2>
          <p className="text-xl text-muted-foreground">
            There are many ways to participate in residence governance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howToGetInvolved.map((item, index) => {
            const IconComponent = item.icon
            return (
              <Card key={index} className="text-center border-2 hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {item.description}
                  </p>
                  <Button variant="outline" size="sm">
                    {item.action}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Contact Council */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Contact Your Council
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Email Council</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Send your questions, concerns, or suggestions directly to the council
                </p>
                <Button variant="outline" size="sm">
                  council@rrra.ca
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6 text-center">
                <MessageSquare className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Submit Feedback</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Use our anonymous feedback form to share your thoughts
                </p>
                <Button variant="outline" size="sm">
                  Feedback Form
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Your Voice Matters
            </h3>
            <p className="text-muted-foreground">
              RRRA Council exists to represent and serve all residence students. 
              We encourage you to get involved, share your ideas, and help us make 
              residence life even better for everyone.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
