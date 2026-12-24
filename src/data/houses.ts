const residenceHouses = [
  { name: "Dundas", slug: "dundas", color: "#AC2848", ink: "#FFF8EF", points: 610 },
  { name: "Frontenac", slug: "frontenac", color: "#2451A4", ink: "#FFF8EF", points: 820 },
  { name: "Glengarry", slug: "glengarry", color: "#006953", ink: "#FFF8EF", points: 940 },
  { name: "Grenville", slug: "grenville", color: "#F6BA33", ink: "#1C1821", points: 580 },
  { name: "Lanark", slug: "lanark", color: "#713C90", ink: "#FFF8EF", points: 710 },
  { name: "Leeds", slug: "leeds", color: "#006C83", ink: "#FFF8EF", points: 760 },
  { name: "Lennox", slug: "lennox", color: "#F58953", ink: "#1C1821", points: 680 },
  { name: "Prescott", slug: "prescott", color: "#39477D", ink: "#FFF8EF", points: 870 },
  { name: "Renfrew", slug: "renfrew", color: "#A7CF55", ink: "#1C1821", points: 540 },
  { name: "Russell", slug: "russell", color: "#913D18", ink: "#FFF8EF", points: 650 },
  { name: "Stormont", slug: "stormont", color: "#3D5966", ink: "#FFF8EF", points: 500 },
  { name: "Rideau", slug: "rideau", color: "#66D5BA", ink: "#1C1821", points: 1010 },
] as const

export const houseDirectory = residenceHouses.map((house) => ({
  ...house,
  rank: 1 + residenceHouses.filter((candidate) => candidate.points > house.points).length,
}))

export const houses = [...houseDirectory].sort((first, second) => first.rank - second.rank)

export type House = (typeof houses)[number]

export const standingsDate = { iso: "2026-12-01", label: "December 1, 2026" }

export const houseResults: {
  name: string
  date: string
  dateLabel: string
  winners: [House["slug"], House["slug"], House["slug"]]
}[] = [
  { name: "Karaoke Night", date: "2026-11-27", dateLabel: "Nov 27", winners: ["rideau", "leeds", "lanark"] },
  {
    name: "Food Drive",
    date: "2026-11-20",
    dateLabel: "Nov 20",
    winners: ["glengarry", "prescott", "renfrew"],
  },
  { name: "Dodgeball", date: "2026-11-06", dateLabel: "Nov 6", winners: ["prescott", "rideau", "frontenac"] },
  {
    name: "Pumpkin Carving",
    date: "2026-10-30",
    dateLabel: "Oct 30",
    winners: ["frontenac", "glengarry", "lennox"],
  },
]
