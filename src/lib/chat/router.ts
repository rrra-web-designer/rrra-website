import { answers } from "./faq"
import { houses } from "@/data/houses"

const topics: [RegExp, keyof typeof answers][] = [
  [/\b(emergenc(y|ies)|urgent|911|danger|security|campus safety|help now|crisis)\b/, "emergency"],
  [/\b(abstentions?|store|shop|grocery|groceries)\b/, "store"],
  [/\b(desk|lock(ed)? out|lockout|maintenance|repair|broken|guests?|visitors?|overnight)\b/, "desk"],
  [/\b(events?|activities|programming|tonight|calendar|what s on|this week)\b/, "events"],
  [/\b(houses?|standings|mascots?|building|points|games)\b/, "houses"],
  [/\b(volunteer\w*|jobs?|hiring|get involved|join)\b/, "volunteer"],
  [/\b(hours?|time|open\w*|close\w*|schedule)\b/, "hours"],
  [/\b(where|address|location|directions|find office)\b/, "location"],
  [/\b(contact|email|phone|call|reach|appointment)\b/, "contact"],
  [/\b(help|support|wellness|mental|health|counselling|accessibility)\b/, "support"],
]

export function routeMessage(message: string) {
  const text = message
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
  const topic = topics.find(([pattern]) => pattern.test(text))?.[1]
  const house = houses.find(({ slug }) => text.split(" ").includes(slug))
  if (house && (!topic || topic === "houses")) {
    return [
      message,
      "Explore " + house.name + " House and its House Games record.",
      "/houses?house=" + house.slug,
      "Open house details",
    ] as const
  }
  return answers[topic ?? "unknown"]
}
