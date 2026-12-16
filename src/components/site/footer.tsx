import { ArrowUp } from "lucide-react"

import { site } from "@/lib/site"
import { Newsletter } from "./newsletter"

export function Footer() {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    { label: "WhatsApp", href: site.whatsapp },
    { label: "Resume", href: site.resume },
    { label: "GitHub", href: site.github },
    { label: "Facebook", href: site.facebook },
    { label: "Product Hunt", href: site.productHunt },
    { label: "LinkedIn", href: site.linkedin },
  ]
  return (
    <footer className="border-t-2 border-primary bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8 sm:pb-10">
        <p className="font-heading text-[clamp(2.25rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
          That was a marketing funnel.
          <br />
          <span className="text-blue-300">Did it work on you?</span>
        </p>
        <Newsletter />
        <div className="mt-12 flex flex-col gap-6 border-t-2 border-zinc-700 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-zinc-300">© {new Date().getFullYear()} Sandip Pal · Marketer &amp; AI builder</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-blue-300 hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-blue-300 hover:underline">
                Back to top <ArrowUp className="size-4" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
