"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Calendar, 
  Clock, 
  Search, 
  Bell, 
  Megaphone, 
  FileText, 
  ExternalLink,
  Filter,
  ChevronRight,
  Star,
  MessageCircle
} from "lucide-react"

interface NewsItem {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  category: string
  priority: "high" | "medium" | "low"
  author: string
  readTime: string
  featured?: boolean
}

const newsCategories = ["All", "Announcements", "Events", "Policy Updates", "Community", "Emergency"]

const newsItems: NewsItem[] = [
  {
    id: "winter-break-hours",
    title: "Updated Office Hours During Winter Break",
    excerpt: "RRRA office hours will be modified during the winter break period. Please note the changed schedule for appointments and inquiries.",
    content: "Due to the winter break period, the RRRA office will operate on modified hours from December 20th through January 8th. Our team will be available Monday through Friday from 10:00 AM to 2:00 PM. Emergency contact information remains the same. All scheduled appointments will be honored, and we encourage students to email us at info@rrra.ca for any urgent matters during this period.",
    date: "December 15, 2024",
    category: "Announcements",
    priority: "high",
    author: "RRRA Executive Team",
    readTime: "2 min read",
    featured: true
  },
  {
    id: "residence-policy-update",
    title: "New Residence Guest Policy Implementation",
    excerpt: "Important updates to the residence guest policy take effect January 15th, 2025. All residents should review these changes.",
    content: "Following student feedback and safety considerations, we're implementing updated guest policies effective January 15th, 2025. Key changes include: extended guest hours on weekends, simplified guest registration process, and new overnight guest procedures. All residents will receive detailed information via email. The policy aims to balance student social needs with community safety and respect.",
    date: "December 12, 2024",
    category: "Policy Updates",
    priority: "high",
    author: "Policy Committee",
    readTime: "4 min read",
    featured: true
  },
  {
    id: "winter-formal-recap",
    title: "Winter Formal 2024: A Night to Remember",
    excerpt: "Over 320 students attended this year's Winter Formal, making it one of our most successful events. Thank you to everyone who participated!",
    content: "This year's Winter Formal exceeded all expectations with 320 attendees enjoying an evening of dancing, dining, and celebration. The event featured a live DJ, professional photography, and a three-course dinner. Special thanks to our event planning committee and all volunteers who made this magical night possible. Photos from the event are now available on our social media pages.",
    date: "December 10, 2024",
    category: "Events",
    priority: "medium",
    author: "Events Committee",
    readTime: "3 min read"
  },
  {
    id: "scholarship-fund-launch",
    title: "RRRA Scholarship Fund Now Accepting Applications",
    excerpt: "We're excited to announce the launch of our new scholarship program for residence students. Applications are now being accepted for the 2025 academic year.",
    content: "The RRRA Scholarship Fund is now open for applications! We're offering five $1,000 scholarships to residence students who demonstrate academic excellence, community involvement, and leadership potential. Applications are due February 28th, 2025. Eligibility criteria include: current residence student status, minimum 3.0 GPA, and evidence of community contribution. Apply online through our website.",
    date: "December 8, 2024",
    category: "Announcements",
    priority: "medium",
    author: "Scholarship Committee",
    readTime: "3 min read"
  },
  {
    id: "fire-drill-reminder",
    title: "Monthly Fire Drill Scheduled for December 20th",
    excerpt: "A mandatory fire drill will take place in all residence buildings on December 20th at 2:00 PM. Please review evacuation procedures.",
    content: "All residence buildings will conduct their monthly fire drill on December 20th at 2:00 PM. This is a mandatory drill for all residents. Please familiarize yourself with your building's evacuation routes and assembly points. The drill is expected to last 15-20 minutes. For safety reasons, elevators will not be operational during the drill. Students with mobility concerns should contact their floor coordinator for assistance.",
    date: "December 5, 2024",
    category: "Emergency",
    priority: "high",
    author: "Safety Committee",
    readTime: "2 min read"
  },
  {
    id: "study-spaces-expansion",
    title: "New 24/7 Study Spaces Now Available",
    excerpt: "We've opened additional 24/7 study spaces in Glengarry and Lanark Houses to support students during exam period.",
    content: "In response to student demand, we've converted additional common areas in Glengarry and Lanark Houses into 24/7 study spaces. These quiet study areas feature comfortable seating, power outlets, and Wi-Fi access. The spaces are available immediately and will remain open through the exam period. Please be respectful of other students and maintain quiet study environment rules.",
    date: "December 3, 2024",
    category: "Community",
    priority: "medium",
    author: "Academic Committee",
    readTime: "2 min read"
  }
]

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null)

  const filteredNews = newsItems.filter(item => {
    const categoryMatch = selectedCategory === "All" || item.category === selectedCategory
    const searchMatch = searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return categoryMatch && searchMatch
  })

  function getPriorityColor(priority: string) {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200"
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200"
      case "low": return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            News & Updates
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Stay In The
            <span className="block text-primary">Loop</span>
            <span className="block">With RRRA</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get the latest updates on residence life, policy changes, events, 
            and important announcements that affect you.
          </p>
        </div>
      </section>

      {/* Featured News */}
      {filteredNews.some(item => item.featured) && (
        <section className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="h-5 w-5 text-yellow-500" />
              <h2 className="text-2xl font-bold text-foreground">Featured Updates</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {filteredNews.filter(item => item.featured).map((item) => (
                <Card key={item.id} className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={`text-xs ${getPriorityColor(item.priority)}`}>
                        {item.priority.toUpperCase()} PRIORITY
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 hover:text-primary transition-colors cursor-pointer">
                      {item.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.date)}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{item.readTime}</span>
                        </span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedNews(item)}
                      >
                        Read More <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search news and updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              {newsCategories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* News List */}
        <div className="space-y-6">
          {filteredNews.filter(item => !item.featured).map((item) => (
            <Card key={item.id} className="border-2 hover:border-primary/30 transition-colors cursor-pointer" onClick={() => setSelectedNews(item)}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      <Badge className={`text-xs ${getPriorityColor(item.priority)}`}>
                        {item.priority.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4">
                      {item.excerpt}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(item.date)}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{item.readTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>{item.author}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 lg:mt-0 lg:ml-6">
                    <Button variant="outline" size="sm">
                      Read Article <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No news items found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </section>

      {/* Newsletter Signup */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Bell className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">Stay Updated</h2>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8">
            Get the latest RRRA news and updates delivered directly to your inbox
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="your.email@carleton.ca"
              type="email"
              className="flex-1"
            />
            <Button>
              Subscribe
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-4">
            You can unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </section>

      {/* Article Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <Badge variant="outline" className="text-xs">
                      {selectedNews.category}
                    </Badge>
                    <Badge className={`text-xs ${getPriorityColor(selectedNews.priority)}`}>
                      {selectedNews.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl mb-4">{selectedNews.title}</CardTitle>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(selectedNews.date)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{selectedNews.readTime}</span>
                    </span>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedNews(null)}
                  className="ml-4"
                >
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {selectedNews.content}
              </p>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-sm text-muted-foreground">
                  By {selectedNews.author}
                </span>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Comment
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
