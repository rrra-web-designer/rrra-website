"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { CouncilExecutives } from "@/components/council-executives"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, MapPin, Mail, Phone, User, MessageSquare, CalendarDays } from "lucide-react"

const appointmentTimeSlots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "1:00 PM", available: true },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: false },
  { time: "4:00 PM", available: true }
]

interface AppointmentFormData {
  name: string
  email: string
  phone: string
  preferredDate: string
  preferredTime: string
  reason: string
  message: string
}

export default function ExecutivesPage() {
  const [showAppointmentForm, setShowAppointmentForm] = useState(false)
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    reason: "",
    message: ""
  })

  function handleInputChange(field: keyof AppointmentFormData, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmitAppointment() {
    console.log("Appointment request:", formData)
    // Here you would typically send the data to your backend
    alert("Appointment request submitted! We'll contact you within 24 hours to confirm.")
    setShowAppointmentForm(false)
    setFormData({
      name: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      reason: "",
      message: ""
    })
  }

  return (
    <div className="bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary">
            RRRA Leadership
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Meet Your
            <span className="block text-primary">Executive</span>
            <span className="block">Team</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our dedicated executive team is here to serve and represent all residence students. 
            Schedule a meeting to discuss your ideas, concerns, or get involved.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => setShowAppointmentForm(true)}
              className="text-lg px-8 py-6"
            >
              <CalendarDays className="mr-2 h-5 w-5" />
              Schedule Appointment
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              <Mail className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Appointment Scheduling Form */}
      {showAppointmentForm && (
        <section className="container mx-auto px-4 py-8">
          <Card className="max-w-3xl mx-auto border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CalendarDays className="h-6 w-6 text-primary" />
                <span>Schedule an Appointment</span>
              </CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below to request a meeting with one of our executives. 
                We'll confirm your appointment within 24 hours.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your.email@carleton.ca"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="(613) 555-0123"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Meeting *</Label>
                  <select
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => handleInputChange("reason", e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select a reason</option>
                    <option value="concern">Submit a Concern</option>
                    <option value="suggestion">Share a Suggestion</option>
                    <option value="get-involved">Get Involved</option>
                    <option value="policy">Policy Question</option>
                    <option value="event">Event Planning</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => handleInputChange("preferredDate", e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Preferred Time *</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {appointmentTimeSlots.map((slot) => (
                      <Button
                        key={slot.time}
                        variant={formData.preferredTime === slot.time ? "default" : "outline"}
                        size="sm"
                        disabled={!slot.available}
                        onClick={() => handleInputChange("preferredTime", slot.time)}
                        className="text-xs"
                      >
                        {slot.time}
                        {!slot.available && " (Booked)"}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Additional Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Please provide any additional details about what you'd like to discuss..."
                  rows={4}
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAppointmentForm(false)}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmitAppointment}
                  disabled={!formData.name || !formData.email || !formData.preferredDate || !formData.preferredTime || !formData.reason}
                >
                  Submit Request
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Executive Team */}
      <CouncilExecutives />

      {/* Office Hours & Contact */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Office Hours & Contact
            </h2>
            <p className="text-xl text-muted-foreground">
              Drop by during office hours or schedule an appointment for dedicated time
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Office Hours</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium">12:00 PM - 3:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-red-600">Closed</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <strong>Note:</strong> Office hours may vary during exam periods and holidays. 
                    Check our latest updates for any changes.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Visit Us</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground">RRRA Office</p>
                    <p className="text-muted-foreground text-sm">
                      232 Residence Commons<br />
                      1233 Colonel By Drive<br />
                      Ottawa, ON K1S 5B7
                    </p>
                  </div>

                  <div>
                    <p className="font-medium text-foreground">Contact Information</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <a href="mailto:info@rrra.ca" className="text-primary hover:underline">
                          info@rrra.ca
                        </a>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <a href="tel:+16135200000" className="text-primary hover:underline">
                          (613) 520-0000
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full mt-4" 
                  variant="outline"
                  onClick={() => setShowAppointmentForm(true)}
                >
                  Schedule Appointment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
