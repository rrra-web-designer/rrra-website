type NewsStory = {
  id: string
  title: string
  category: string
  summary: string
  body: string
  href: string
  action: string
  published?: string // YYYY-MM-DD when a publication date is known.
}

export const news: readonly NewsStory[] = [
  {
    id: "house-games",
    title: "Get to know House Games",
    category: "House life",
    summary: "Find your house and see how the twelve residence communities come together to compete.",
    body: "House Games give residents a chance to meet their neighbours, represent their house, and try something new. The House Games page brings together the house directory, standings, and competition updates.",
    href: "/houses",
    action: "Explore House Games",
  },
  {
    id: "resident-voice",
    title: "Bring an idea to Council",
    category: "Council",
    summary: "Your house councillor can help bring questions and ideas about residence to RRRA Council.",
    body: "If you have an idea for residence or a concern that affects your house, start by contacting RRRA. Include your house and a short description so the association can direct your message to the right person.",
    href: "/governance",
    action: "Visit Governance",
  },
  {
    id: "store-essentials",
    title: "Essentials at Abstentions",
    category: "Abstentions",
    summary: "Get familiar with the residence store before you make a trip.",
    body: "Abstentions is the RRRA residence store in Teraanga Commons. Visit the store page for regular hours, seasonal notices, and an overview of the snacks, drinks, and essentials you can find there.",
    href: "/abstentions",
    action: "Visit Abstentions",
  },
]
