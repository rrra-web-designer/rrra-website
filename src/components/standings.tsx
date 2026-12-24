import { houses } from "@/data/houses"
import styles from "@/app/houses/houses.module.css"

export function Standings({ limit }: { limit?: number }) {
  return (
    <table className={styles.standings} aria-label="Sample house points standings">
      <thead>
        <tr>
          <th scope="col">Rank</th>
          <th scope="col">House</th>
          <th scope="col">Points</th>
        </tr>
      </thead>
      <tbody>
        {houses.slice(0, limit).map(({ name, slug, color, points, rank }) => (
          <tr key={slug}>
            <td>{rank}</td>
            <th scope="row">
              <span className={styles.swatch} style={{ background: color }} aria-hidden="true" />
              {name}
            </th>
            <td>{points.toLocaleString("en-CA")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
