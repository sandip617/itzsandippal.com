import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

// Shared section header: numbered kicker, big Archivo title, optional intro on the right
export function SectionHeading({
  id,
  kicker,
  title,
  intro,
  invert = false,
}: {
  id: string
  kicker: string
  title: ReactNode
  intro?: ReactNode
  invert?: boolean
}) {
  return (
    <div className="mb-12 grid gap-4 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-end">
      <div>
        <p className={cn("text-sm font-bold tracking-widest uppercase", invert ? "text-blue-300" : "text-brand")}>{kicker}</p>
        <h2 id={id} data-split className="mt-3 font-heading text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {intro && <p className={cn("text-lg", invert ? "text-zinc-300" : "text-muted-foreground")}>{intro}</p>}
    </div>
  )
}
