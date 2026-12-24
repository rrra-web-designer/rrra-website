import { existsSync } from "node:fs"
import { join } from "node:path"
import { mascotPaths, mediaPaths } from "@/data/assets"

function available(paths: string[]) {
  return paths.find((path) => existsSync(join(process.cwd(), "public", path))) ?? null
}

export function mascot(slug: string) {
  return available(mascotPaths(slug))
}

export function media(slot: string) {
  return available(mediaPaths(slot))
}
