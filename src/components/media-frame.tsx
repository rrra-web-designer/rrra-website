import Image from "next/image"
import { media } from "@/lib/media"

export function MediaFrame({ slot, className, alt }: { slot: string; className?: string; alt: string }) {
  const src = media(slot)
  return (
    <div className={className} style={{ overflow: "hidden" }} aria-hidden={!src || !alt || undefined}>
      {src && (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" />
      )}
    </div>
  )
}
