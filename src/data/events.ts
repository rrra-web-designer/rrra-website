export const eventCategories = ["All", "Academic", "Council", "Wellness", "Social", "House Games"] as const

export type EventCategory = Exclude<(typeof eventCategories)[number], "All">

export type ResidenceEvent = {
  id: string
  title: string
  category: EventCategory
  date: string
  time: string
  location: string
  description: string
  photo: number
  alt: string
}

export const events: ResidenceEvent[] = [
  {
    id: "karaoke-night",
    title: "Karaoke Night",
    category: "Social",
    date: "2027-01-15",
    time: "7–9 pm",
    location: "Teraanga Commons",
    description:
      "Pick a song, bring a friend and take the mic. Duets, group singalongs and enthusiastic audience members are welcome.",
    photo: 2,
    alt: "Three friends singing karaoke together under warm lights",
  },
  {
    id: "residence-volleyball",
    title: "Residence Volleyball",
    category: "House Games",
    date: "2027-01-20",
    time: "6–8 pm",
    location: "Athletics Gymnasium",
    description:
      "Get a team together or come cheer for your house at a friendly indoor volleyball tournament.",
    photo: 3,
    alt: "Two teams jump to play the ball at an indoor volleyball net",
  },
  {
    id: "study-together",
    title: "Study Together",
    category: "Academic",
    date: "2027-01-25",
    time: "6–8 pm",
    location: "Residence Lounge",
    description:
      "Bring an assignment and work alongside other residents. Drop in for a full study session or a short stretch of focused work.",
    photo: 4,
    alt: "A group of students study together at a shared table",
  },
  {
    id: "stretch-and-reset",
    title: "Stretch & Reset",
    category: "Wellness",
    date: "2027-01-28",
    time: "5–6 pm",
    location: "Residence Lounge",
    description:
      "Take a break from your day with gentle movement and guided stretching. Wear something comfortable and bring water.",
    photo: 5,
    alt: "A group stretches together on mats in a bright indoor studio",
  },
  {
    id: "residence-council",
    title: "Residence Council",
    category: "Council",
    date: "2027-02-03",
    time: "7–8 pm",
    location: "Teraanga Commons",
    description:
      "Meet your residence representatives and bring questions or ideas about life in residence to the council discussion.",
    photo: 6,
    alt: "Students talk around a table with books and notebooks",
  },
  {
    id: "snow-sculpture",
    title: "Snow Sculpture",
    category: "House Games",
    date: "2027-02-06",
    time: "2–4 pm",
    location: "Residence Commons",
    description:
      "Bundle up and work with your house to turn a pile of snow into something worth showing off.",
    photo: 9,
    alt: "Two people building a snowman outside on a winter day",
  },
  {
    id: "board-game-night",
    title: "Board Game Night",
    category: "Social",
    date: "2027-02-10",
    time: "7–9 pm",
    location: "Residence Lounge",
    description:
      "Bring a favourite board game or learn one from your neighbours. Come on your own or with friends.",
    photo: 7,
    alt: "A group of friends play a board game at a wooden table",
  },
]

export function formatEventDate(
  date: string,
  options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" },
) {
  return new Intl.DateTimeFormat("en-CA", { ...options, timeZone: "UTC" }).format(new Date(date))
}

export function residenceDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Toronto", dateStyle: "short" }).format(
    new Date(),
  )
}
