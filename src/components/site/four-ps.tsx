// Flip idea from 21st "Tilt Flip Card" (cesaroeduardo/flip-card): controlled state, no deps. Tap, not hover.
import { useState } from "react"
import { RotateCw } from "lucide-react"

import { cn } from "@/lib/utils"
import { SectionHeading } from "./section-heading"

const ps = [
  { name: "Product", q: "What do I offer?", a: "Work with a job to do: campaigns, content, photos, video and AI-built websites." },
  { name: "Price", q: "What does it cost?", a: "Flexible and value-first. Internships, freelance or collabs. Let’s find what fits." },
  { name: "Place", q: "Where do I work?", a: "On location for shoots. Remote for strategy, content and builds." },
  { name: "Promotion", q: "How did you find me?", a: "You’re looking at it. This website is the campaign." },
]

function FlipCard({ name, q, a }: (typeof ps)[number]) {
  const [flipped, setFlipped] = useState(false)
  const face = "absolute inset-0 flex flex-col border-2 border-zinc-50 p-6 [backface-visibility:hidden]"

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${name}. ${flipped ? a : q}`}
      onClick={() => setFlipped((f) => !f)}
      // keyboard users see the answer as soon as they tab onto a card; Enter/Space flips it back
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFlipped(true)}
      onBlur={() => setFlipped(false)}
      className="group h-64 w-full text-left [perspective:1000px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
    >
      <span
        className={cn(
          "relative block size-full transition-transform duration-500 [transform-style:preserve-3d]",
          flipped && "[transform:rotateY(180deg)]",
        )}
      >
        <span className={cn(face, "bg-primary")} aria-hidden>
          <span className="font-heading text-7xl leading-none font-extrabold text-blue-300">P</span>
          <span className="mt-auto font-heading text-2xl font-extrabold">{name}</span>
          <span className="mt-1 text-zinc-300">{q}</span>
          <RotateCw className="absolute top-6 right-6 size-5 text-zinc-400 transition-transform duration-300 group-hover:rotate-90" aria-hidden />
        </span>
        <span className={cn(face, "justify-between bg-brand [transform:rotateY(180deg)]")} aria-hidden>
          <span className="text-sm font-bold tracking-widest uppercase">{name}</span>
          <span className="text-lg leading-snug font-semibold">{a}</span>
        </span>
      </span>
    </button>
  )
}

export function FourPs() {
  return (
    <section aria-labelledby="fourps-title" className="border-t-2 border-primary bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          id="fourps-title"
          invert
          kicker="The marketing mix"
          title={
            <>
              The <span className="text-blue-300">4Ps</span> of me.
            </>
          }
          intro="Every marketer learns the 4Ps. Here they are, applied to me. Tap a card to flip it."
        />
        <ul data-reveal="group" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ps.map((p) => (
            <li key={p.name}>
              <FlipCard {...p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
