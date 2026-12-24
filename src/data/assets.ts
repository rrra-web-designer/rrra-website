export function eventImage(number: number) {
  return `/images/events/event-${number}.jpg`
}

export function mascotPaths(slug: string) {
  return ["png", "svg"].map((format) => `/images/houses/${slug}.${format}`)
}

export function mediaPaths(slot: string) {
  const folder = slot.startsWith("instagram-") ? "social" : "campus"
  return ["jpg", "webp", "png"].map((format) => `/images/${folder}/${slot}.${format}`)
}
