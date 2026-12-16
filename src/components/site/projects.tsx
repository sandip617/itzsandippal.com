// Adapted from 21st Kokonut UI "Bento Grid" (kokonutd/bento-grid), restyled to MASTER
import { ArrowRight, ArrowUpRight, CodeXml, Newspaper } from "lucide-react"
import { useEffect, useState } from "react"

import { projects, type Project } from "@/data/projects"
import { cn } from "@/lib/utils"

function isExternal(href: string) {
  return href.startsWith("http")
}

// Product Hunt: "Launching · 22 Dec" until launch day (Pacific), then a link to the post
function ProductHuntBadge({ ph }: { ph: NonNullable<Project["productHunt"]> }) {
  const launched = Date.now() >= new Date(`${ph.date}T00:01:00-08:00`).getTime()
  const day = new Date(`${ph.date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
  const inner = (
    <>
      <span className="grid size-5 place-items-center rounded-full bg-[#ff6154] text-[11px] font-extrabold text-white" aria-hidden>
        P
      </span>
      {launched ? "On Product Hunt" : `Launching on Product Hunt · ${day}`}
    </>
  )
  const cls = "inline-flex w-fit items-center gap-2 border border-[#ff6154]/40 bg-[#ff6154]/10 px-2.5 py-1 text-xs font-bold text-[#c0392b]"
  return launched ? (
    <a href={`https://www.producthunt.com/posts/${ph.slug}`} target="_blank" rel="noopener" className={`${cls} hover:bg-[#ff6154]/20`}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <p className={cls}>{inner}</p>
  )
}

// Live count of News Board editions, read from the board's own index; hidden until it loads
function NewsBoardEditions() {
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    fetch("https://news.itzsandippal.com/data/index.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setN(Array.isArray(j?.days) ? j.days.length : null))
      .catch(() => {})
  }, [])
  if (!n) return null
  return (
    <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
      <Newspaper className="size-4 text-brand" aria-hidden />
      {n} editions published so far, a new one every morning
    </p>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const ext = p.live ? isExternal(p.live.href) : false
  return (
    <article
      className={cn(
        "group flex flex-col border-2 border-primary bg-card transition-[translate,box-shadow] duration-200",
        "hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--primary)] focus-within:shadow-[6px_6px_0_0_var(--primary)]",
        p.wide && "is-wide md:col-span-2",
      )}
    >
      <div
        className={cn(
          "card-media relative h-56 overflow-hidden border-b-2 border-primary sm:h-64",
          p.logo ? "grid place-items-center bg-amber-400" : "bg-muted",
        )}
      >
        <img
          src={p.image}
          alt={p.imageAlt}
          loading="lazy"
          decoding="async"
          width={p.logo ? 128 : 960}
          height={p.logo ? 128 : 600}
          className={cn(
            p.logo
              ? "size-28 border-2 border-primary shadow-[4px_4px_0_0_var(--primary)]"
              : p.center ? "size-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" : "size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]",
          )}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-col-reverse gap-1.5">
          <h3 className="font-heading text-2xl font-extrabold tracking-tight">{p.title}</h3>
          <p className="text-xs font-bold tracking-wider text-brand uppercase">{p.kind}</p>
        </div>
        <p className="text-base leading-relaxed text-muted-foreground">{p.problem}</p>
        {p.liveStat === "newsBoardEditions" && <NewsBoardEditions />}
        {p.productHunt && <ProductHuntBadge ph={p.productHunt} />}

        <ul aria-label="Tools used" className="flex flex-wrap gap-1.5">
          {p.tools.map((t) => (
            <li key={t} className="border border-primary/20 bg-muted px-2 py-0.5 text-xs font-semibold">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
          {!p.live && (
            <span className="inline-flex min-h-11 items-center gap-2 border-2 border-primary/30 px-4 font-semibold text-muted-foreground">
              <span className="size-2 rounded-full bg-amber-400" aria-hidden />
              Back soon
            </span>
          )}
          {p.live && (
          <a
            href={p.live.href}
            {...(ext ? { target: "_blank", rel: "noopener" } : {})}
            className="inline-flex min-h-11 items-center gap-2 bg-brand px-4 font-semibold text-brand-foreground transition-colors duration-200 hover:bg-brand/90"
          >
            <span className="size-2 rounded-full bg-green-300" aria-hidden />
            {p.live.label}
            <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">: {p.title}{ext ? " (opens in a new tab)" : ""}</span>
          </a>
          )}
          {p.more && (
            <a href={p.more.href} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-brand">
              {p.more.label}
              <span className="sr-only">: {p.title}</span>
            </a>
          )}
          {p.code && (
            <a
              href={p.code}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:text-brand"
            >
              <CodeXml className="size-4" aria-hidden /> Code
              <span className="sr-only">: {p.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

// Desktop (lg+, motion allowed): .hscroll CSS turns the grid into one row that lib/motion.ts
// scrolls sideways while the section is pinned. Everywhere else it is a normal bento grid.
export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="hscroll scroll-mt-20 border-t-2 border-primary bg-muted/40">
      {/* old project pages link back to /#series */}
      <span id="series" aria-hidden className="block scroll-mt-20" />
      <div data-hscroll-track data-reveal="group" className="hscroll-track mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:px-8 md:grid-cols-3 lg:py-28">
        <div className="flex flex-col gap-4 pb-6 md:col-span-3">
          <p className="text-sm font-bold tracking-widest text-brand uppercase">01 · What I built</p>
          <h2 id="work-title" data-split className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
            Proof, not promises.
          </h2>
          <p className="max-w-md text-lg text-muted-foreground">
            Six things I planned, built with AI and shipped. Five are live and free to use, and one is coming back soon.
          </p>
          <p className="text-sm text-muted-foreground">
            Installing a Safari extension?{" "}
            <a href="/guides/safari-extensions/" className="font-semibold text-foreground underline underline-offset-4 hover:text-brand">
              Step-by-step setup guide
            </a>
          </p>
          <p aria-hidden className="hscroll-hint mt-auto items-center gap-2 text-sm font-bold tracking-widest uppercase">
            Keep scrolling <ArrowRight className="size-4" />
          </p>
        </div>

        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  )
}
