"use client"

interface FooterBarProps {
  leftText: string
  leftHref?: string
  rightText: string
}

export function FooterBar({ leftText, leftHref, rightText }: FooterBarProps) {
  return (
    <div className="border-t border-white/10 bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm">
          <div>
            {leftHref ? (
              <a
                href={leftHref}
                className="hover:text-white/80 transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
              >
                {leftText}
              </a>
            ) : (
              <span>{leftText}</span>
            )}
          </div>
          <div>{rightText}</div>
        </div>
      </div>
    </div>
  )
}
