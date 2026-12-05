import { SectionHeading } from "./section-heading"

// The old site's four playbooks, merged into one short process
const steps = [
  { title: "Brief & goal", text: "One clear, measurable goal, and who we’re talking to." },
  { title: "Research", text: "Your audience, your competitors and the platforms that matter." },
  { title: "Build & create", text: "The campaign, content or AI-built site, made fast and tested." },
  { title: "Launch & learn", text: "Publish, watch the numbers and fix what isn’t working." },
]

export function Playbook() {
  return (
    <section id="playbook" aria-labelledby="playbook-title" className="scroll-mt-20 border-t-2 border-primary">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          id="playbook-title"
          kicker="04 · Playbook"
          title="How a project runs."
          intro="Four steps, whether it’s a reel, a campaign or a website."
        />
        <ol data-reveal="group" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col border-2 border-primary bg-card p-6">
              <span className="font-heading text-5xl leading-none font-extrabold text-brand" aria-hidden>
                0{i + 1}
              </span>
              <h3 className="mt-6 font-heading text-xl font-extrabold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
