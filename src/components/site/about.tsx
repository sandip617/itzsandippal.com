import { SectionHeading } from "./section-heading"

const how = [
  { step: "Plan", text: "Like a marketer first: who it’s for, what it should make them do, and how we’ll know it worked." },
  { step: "Build", text: "With AI tools like Claude Code as my build partner. I write the brief, review what it makes and test it." },
  { step: "Ship", text: "Live on the web, then I watch the numbers and improve it." },
]

// data-count numbers count up on scroll (lib/motion.ts); the real value is already in the HTML
const stats = [
  { value: "5", count: 5, label: "Projects live" },
  { value: "4", count: 4, label: "Services" },
  { value: "2", count: 2, label: "Languages: EN + বাংলা" },
]

// Old site's About, cut down, plus how I build with AI
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t-2 border-primary">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          id="about-title"
          kicker="02 · About Sandip Pal"
          title={
            <>
              Business brain.
              <br />
              <span className="text-brand">Creative hands.</span>
            </>
          }
        />
        <div data-reveal="group" className="grid gap-6 text-lg leading-relaxed text-muted-foreground md:grid-cols-2 md:gap-12">
          <p>
            I’m Sandip Pal (<span lang="bn">সন্দীপ পাল</span>), a marketer and AI builder based in Bengaluru, India. I
            study how <strong className="font-semibold text-foreground">markets, customers and brands</strong> work,
            then use AI to build the tools I need, and a camera to tell the story.
          </p>
          <p>
            Most people are either “the creative one” or “the business one”. I try to be both: everything I make should
            look good <em className="font-semibold text-foreground not-italic">and</em> have a job to do.
          </p>
        </div>

        <h3 className="mt-16 font-heading text-2xl font-extrabold tracking-tight">How I build with AI</h3>
        <ol data-reveal="group" className="mt-6 grid gap-5 md:grid-cols-3">
          {how.map((h, i) => (
            <li key={h.step} className="border-2 border-primary bg-card p-6">
              <p className="text-sm font-bold tracking-widest text-brand uppercase">
                0{i + 1} · {h.step}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{h.text}</p>
            </li>
          ))}
        </ol>

        <dl data-reveal="group" className="mt-16 grid grid-cols-3 border-2 border-primary bg-primary text-primary-foreground">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end p-4 sm:p-7 ${i ? "border-l-2 border-zinc-700" : ""}`}
            >
              <dt className="mt-2 text-sm text-zinc-300">{s.label}</dt>
              <dd className="font-heading text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl">
                <span data-count={s.count}>{s.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
