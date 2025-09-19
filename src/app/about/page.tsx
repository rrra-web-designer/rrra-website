"use client"

import { Header } from "@/components/header"
import { PhotoSliderBackground } from "@/components/photo-slider-background"
import { CampusMap3D } from "@/components/CampusMap3D"
import { CouncilExecutives } from "@/components/council-executives"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Home, Heart, Award, Target, Eye } from "lucide-react"

// Hero images for background
const heroImages = [
  "/IMG_4471-scaled-1920w.webp"
]

export default function AboutPage() {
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
            About RRRA
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
            Building Community
            <span className="block text-white drop-shadow-2xl">One Residence</span>
            <span className="block drop-shadow-2xl">At A Time</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            The Rideau River Residence Association has been enhancing student life and 
            fostering community connections since our founding. We're here to make your 
            residence experience memorable and meaningful.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-2 hover:border-primary/30 transition-colors">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To enhance the residential experience of students by fostering community, 
                providing support services, advocating for student needs, and creating 
                opportunities for personal growth and development within our residence community.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/30 transition-colors">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading residence association that creates an inclusive, 
                supportive, and vibrant community where every student can thrive 
                academically, socially, and personally during their university experience.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What We Do */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What We Do
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            RRRA serves as the voice of residence students, organizing events, providing 
            support, and ensuring your concerns are heard.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center border-2 hover:border-primary/30 transition-colors">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Community Building</h3>
              <p className="text-muted-foreground">
                Organizing events, activities, and programs that bring residents together 
                and create lasting friendships and memories.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-2 hover:border-primary/30 transition-colors">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Student Advocacy</h3>
              <p className="text-muted-foreground">
                Representing student interests in university decisions and working to 
                improve residence policies and services.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-2 hover:border-primary/30 transition-colors">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Leadership Development</h3>
              <p className="text-muted-foreground">
                Providing opportunities for students to develop leadership skills through 
                volunteer work and executive positions.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Interactive Residence Map */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Residences
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the different residence buildings that make up our vibrant community
          </p>
        </div>
        <CampusMap3D />
      </section>

      {/* History */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our History
            </h2>
          </div>
          
          <div className="space-y-8">
            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Badge variant="outline">1960s</Badge>
                  <h3 className="text-lg font-semibold">Foundation</h3>
                </div>
                <p className="text-muted-foreground">
                  RRRA was established to give residence students a unified voice and 
                  to coordinate activities across the different residence buildings.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Badge variant="outline">1980s-1990s</Badge>
                  <h3 className="text-lg font-semibold">Growth & Expansion</h3>
                </div>
                <p className="text-muted-foreground">
                  As the university grew, RRRA expanded its services and programs, 
                  establishing many of the traditions and events that continue today.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Badge variant="outline">2000s-Present</Badge>
                  <h3 className="text-lg font-semibold">Modern Era</h3>
                </div>
                <p className="text-muted-foreground">
                  RRRA has evolved to meet the changing needs of modern students, 
                  incorporating digital communications and expanding support services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Involved?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our community and help us make residence life even better for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Join Our Team
            </Button>
            <Button variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
