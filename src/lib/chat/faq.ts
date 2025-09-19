export interface ChatIntent {
  id: string
  utterances: string[]
  answer: string
}

export interface QuickAction {
  label: string
  href: string
}

export const chatIntents: ChatIntent[] = [
  {
    id: "hours",
    utterances: ["hours", "office hours", "when open", "what time", "schedule"],
    answer: "RRRA Office hours: Monday–Friday, 9am–5pm. Location: 232 Residence Commons (Teraanga Commons)."
  },
  {
    id: "contact",
    utterances: ["contact", "email", "reach", "how to contact", "phone", "call"],
    answer: "Email us at info@rrra.ca. For emergencies call Campus Security: (613) 520-4444."
  },
  {
    id: "office",
    utterances: ["where is rrra", "office location", "address", "find office", "directions"],
    answer: "RRRA Office is in Teraanga Commons • 232 Residence Commons, 1233 Colonel By Dr, K1S 5B7."
  },
  {
    id: "events",
    utterances: ["events", "what's on", "tonight", "this week", "activities", "programming"],
    answer: "Check Programming & Events for upcoming activities. Tip: filter by your House to see nearby events."
  },
  {
    id: "volunteer",
    utterances: ["volunteer", "join crew", "get involved", "help out", "participate"],
    answer: "Join a House Crew or volunteer on campus. See Get Involved for open roles and signup."
  },
  {
    id: "support",
    utterances: ["support", "help", "mental health", "accessibility", "assistance", "counseling"],
    answer: "Support options: Report a Concern, Peer Support, Accessibility Help, and Emergency & Security (24/7)."
  },
  {
    id: "houses",
    utterances: ["my house", "find house", "neighbourhoods", "lennox", "residence", "building"],
    answer: "Go to Neighbourhoods to find your House page, events, and leaders."
  },
  {
    id: "emergency",
    utterances: ["emergency", "urgent", "crisis", "security", "911", "help now"],
    answer: "For emergencies call Campus Security immediately: (613) 520-4444. Available 24/7 for all residence emergencies."
  },
  {
    id: "maintenance",
    utterances: ["maintenance", "repair", "broken", "fix", "work order", "facilities"],
    answer: "Report maintenance issues through our online portal or call the Residence Desk at (613) 520-2600 during business hours."
  },
  {
    id: "guest",
    utterances: ["guest", "visitor", "overnight", "friend", "family", "stay over"],
    answer: "All overnight guests must be registered and follow our guest policy. Check the Guest Policy document in our Resource Library."
  }
]

export const quickActions: QuickAction[] = [
  { label: "Programming & Events", href: "/events" },
  { label: "Get Involved", href: "/council" },
  { label: "Report a Concern", href: "/resources" },
  { label: "Emergency & Security", href: "tel:+16135204444" }
]

// Predefined questions users can select from
export const commonQuestions = [
  "What are your office hours?",
  "How do I contact RRRA?", 
  "Where is the RRRA office?",
  "What events are happening?",
  "How can I get involved?",
  "What support is available?",
  "How do I find my house?",
  "What's the emergency number?"
]

export const welcomeMessage = "Hi! I'm here to help with RRRA questions. Select a question below or type your own."

export const defaultAnswer = "I can help with hours, events, volunteering, houses, and support. Try: \"What's on this week?\" or use the quick actions below."
