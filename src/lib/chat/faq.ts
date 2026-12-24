import { address } from "@/data/rrra"
import { officeHours } from "@/lib/hours"

export const answers = {
  hours: ["Office hours", officeHours + ". Contact RRRA to check holiday hours.", "/about#office", "Find us"],
  contact: [
    "Contact RRRA",
    "Email info@rrra.ca for general questions or an appointment.",
    "mailto:info@rrra.ca",
    "Email RRRA",
  ],
  location: ["Location", "Find the RRRA office in " + address + ".", "/about#office", "Directions"],
  events: [
    "Events",
    "Explore the residence calendar by date or category, including House Games.",
    "/programming",
    "Browse events",
  ],
  support: [
    "Support",
    "Find housing resources, mental health support and key phone numbers.",
    "/services#emergency-contacts-title",
    "Support contacts",
  ],
  houses: [
    "Find my house",
    "Look for the building on your residence assignment. Choose it to see the standings and council contact.",
    "/houses",
    "Find a house",
  ],
  emergency: [
    "Emergency number",
    "For an emergency, call 911. On campus, call Campus Safety at 613-520-4444.",
    "tel:+16135204444",
    "Call Campus Safety",
  ],
  volunteer: [
    "Get involved",
    "Find roles in programming, media and the volunteer team.",
    "/#get-involved",
    "See opportunities",
  ],
  store: [
    "Abstentions",
    "The residence store is in Teraanga Commons. Check the schedule and confirm current hours before visiting.",
    "/abstentions",
    "Store details",
  ],
  desk: [
    "Residence Desk",
    "Contact the Residence Desk at 613-520-5609 for lockouts, maintenance and guest questions.",
    "tel:+16135205609",
    "Call the desk",
  ],
  unknown: [
    "",
    "I couldn’t match that question. Try a topic above or email info@rrra.ca.",
    "mailto:info@rrra.ca",
    "Contact RRRA",
  ],
} as const
