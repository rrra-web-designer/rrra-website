# Swapping RRRA photos and mascots

Start in `public/images/`. Copy the approved file to the folder below using the exact lower-case name. Run `npm run build` and redeploy for production. Refresh the page in local development. Replacing a file keeps existing links intact.

## House mascots and councillor portraits

Use a square, transparent PNG for the optional mascot in a house’s details, ideally 1,000 × 1,000 pixels. A trusted self-contained SVG with the same name also works. PNG takes priority. The scoreboard uses the house’s initials and colour on its fabric pennant. Use a landscape 4∶3 photograph with the councillor near the centre.

| House | Mascot in `houses/` | Portrait in `campus/` |
| --- | --- | --- |
| Dundas | `dundas.png` | `governance-dundas.jpg` |
| Frontenac | `frontenac.png` | `governance-frontenac.jpg` |
| Glengarry | `glengarry.png` | `governance-glengarry.jpg` |
| Grenville | `grenville.png` | `governance-grenville.jpg` |
| Lanark | `lanark.png` | `governance-lanark.jpg` |
| Leeds | `leeds.png` | `governance-leeds.jpg` |
| Lennox | `lennox.png` | `governance-lennox.jpg` |
| Prescott | `prescott.png` | `governance-prescott.jpg` |
| Renfrew | `renfrew.png` | `governance-renfrew.jpg` |
| Russell | `russell.png` | `governance-russell.jpg` |
| Stormont | `stormont.png` | `governance-stormont.jpg` |
| Rideau | `rideau.png` | `governance-rideau.jpg` |

## Campus and social photography

Choose JPG, WebP or PNG in that order of preference. Outside the hero, optional photos appear only when their files are present. The hero uses `events/event-10.jpg` for the larger print and `events/event-1.jpg` for the smaller one unless you supply the corresponding hero files. Replacing either event photo also changes the hero when it uses that file. The back print keeps its current paper layer when its file is absent.

| Folder | Filenames | Suggested crop |
| --- | --- | --- |
| `campus/` | `hero-main.jpg`, `hero-side-1.jpg`, `hero-side-2.jpg` | 4∶3, 3∶2, 4∶3 |
| `campus/` | `about-leadership.jpg`, `about-campus.jpg` | 4∶3, 3∶2 |
| `campus/` | `abstentions-store.jpg`, `abstentions-snacks.jpg`, `abstentions-drinks.jpg`, `abstentions-groceries.jpg`, `abstentions-period-products.jpg` | 4∶3 |
| `campus/` | `abstentions-team-manager.jpg`, `abstentions-team-assistant.jpg`, `abstentions-team-clerk.jpg` | 1∶1 |
| `campus/` | `news-house-games.jpg`, `news-resident-voice.jpg`, `news-store-essentials.jpg` | 4∶3 |
| `campus/` | `news-cover-2026.jpg`, `news-cover-2025.jpg` | 4∶5. The 2026 cover also appears on Home. |
| `social/` | `instagram-1.jpg`, `instagram-2.jpg`, `instagram-3.jpg`, `instagram-4.jpg` | 1∶1 |

## Event photography

Keep each local JPG under 300 KB. Use landscape photos with the subject near the centre so the 3∶2 original can also fill wider event cards. Keep replacement photos consistent with the subject and alt text. See [photo credits](events/CREDITS.md).

| Filename in `events/` | Subject |
| --- | --- |
| `event-1.jpg` | Concert crowd |
| `event-2.jpg` | Karaoke |
| `event-3.jpg` | Volleyball |
| `event-4.jpg` | Study group |
| `event-5.jpg` | Wellness class |
| `event-6.jpg` | Council meeting |
| `event-7.jpg` | Board games |
| `event-8.jpg` | Picnic |
| `event-9.jpg` | Snow sculpture |
| `event-10.jpg` | Students walking together |

Check the hero, event cards, house spotlight and portraits at desktop and phone widths after a swap. The path rules live in `src/data/assets.ts`.
