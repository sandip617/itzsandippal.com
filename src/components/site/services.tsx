import { Camera, PenLine, Sparkles, TrendingUp, type LucideIcon } from "lucide-react"

import { SectionHeading } from "./section-heading"

const services: { icon: LucideIcon; title: string; text: string; tags: string[] }[] = [
  {
    icon: TrendingUp,
    title: "Digital Marketing & SEO",
    text: "Campaigns built for reach, and search-friendly pages that help the right people find you.",
    tags: ["Social strategy", "Keyword research", "On-page SEO"],
  },
  {
    icon: PenLine,
    title: "Content Creation",
    text: "Clear, scroll-stopping posts, carousels and copy shaped around your audience.",
    tags: ["Posts & carousels", "Copywriting"],
  },
  {
    icon: Sparkles,
    title: "AI-built Websites",
    text: "Landing pages and small tools, planned like a marketer and built with AI. Fast, and live in days.",
    tags: ["Landing pages", "Extensions", "Automations"],
  },
  {
    icon: Camera,
    title: "Photo & Video",
    text: "Photos, reels and edits with the pacing, captions and sound each platform needs.",
    tags: ["Portraits & products", "Reels", "Editing"],
  },
]

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 border-t-2 border-primary bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          id="services-title"
          kicker="03 · Services"
          title="How I can help."
          intro="Four services, one goal: work that looks good and gets results."
        />
        <ol data-reveal="group" className="grid border-2 border-primary bg-card sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text, tags }, i) => (
            <li
              key={title}
              className={`relative flex flex-col gap-3 p-6 sm:p-8 ${i > 0 ? "border-t-2 border-primary" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 ? "sm:border-l-2" : ""}`}
            >
              <span className="absolute top-6 right-6 font-heading text-sm font-bold text-muted-foreground sm:top-8 sm:right-8" aria-hidden>
                0{i + 1}
              </span>
              <span className="grid size-12 place-items-center border-2 border-primary bg-brand text-brand-foreground">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight">{title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
              <p className="mt-auto pt-2 text-sm font-semibold">{tags.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
