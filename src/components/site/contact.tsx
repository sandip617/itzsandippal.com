import { useState, type FormEvent, type ReactNode } from "react"
import { ArrowRight, ArrowUpRight, CheckCircle2, FileText, Loader2, Mail, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { site, WEB3FORMS_KEY } from "@/lib/site"
import { SectionHeading } from "./section-heading"

const services = ["Digital Marketing & SEO", "Content Creation", "AI-built Website", "Photo & Video", "Not sure yet"]
const goals = ["Grow our audience", "Launch something new", "Look more professional", "Sell more", "Tell our story"]

const field = "h-12 border-2 border-primary bg-background px-3 text-base md:text-base"
const select = `${field} w-full appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2318181B' stroke-width='2' fill='none'/%3E%3C/svg%3E")] bg-[position:right_14px_center] bg-no-repeat pr-10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50`

type Status = { state: "idle" | "sending" | "sent" | "mailto" } | { state: "error"; message: string }

type Errors = Partial<Record<"name" | "email" | "service" | "goal", string>>

function validate(d: Record<string, string>): Errors {
  const e: Errors = {}
  if (!d.name?.trim()) e.name = "Please tell me your name."
  if (!d.email?.trim()) e.email = "Please add your email so I can reply."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "That email doesn’t look right. Check for typos."
  if (!d.service) e.service = "Pick the service you need."
  if (!d.goal) e.goal = "Pick what you want this to achieve."
  return e
}

// Label + control + error message right under the field
function Field({ name, label, required, error, className, children }: {
  name: string; label: string; required?: boolean; error?: string; className?: string; children: ReactNode
}) {
  return (
    <div className={`grid content-start gap-2 ${className ?? ""}`}>
      <Label htmlFor={name}>
        {label} {required && <Required />}
      </Label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function Required() {
  return (
    <span className="text-destructive" aria-hidden>
      *
    </span>
  )
}

export function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" })
  const [errors, setErrors] = useState<Errors>({})
  const err = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {}

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.botcheck) return // honeypot: bots tick hidden boxes

    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      ;(form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }

    const subject = `New brief: ${data.service} for ${data.name}${data.business ? ` (${data.business})` : ""}`
    // Last resort: open the visitor's email app with the brief filled in
    const openMail = () => {
      const body = ["name", "email", "business", "service", "goal", "message"]
        .filter((k) => data[k]?.trim())
        .map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${data[k].trim()}`)
        .join("\n")
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ state: "mailto" })
    }

    setStatus({ state: "sending" })
    try {
      let ok = false
      if (WEB3FORMS_KEY !== "WEB3FORMS_KEY") {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, access_key: WEB3FORMS_KEY, subject, from_name: "itzsandippal.com" }),
        })
        ok = Boolean((await res.json()).success)
      } else {
        // FormSubmit: no key needed; the first message sends an Activate link to the inbox once
        const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
          signal: AbortSignal.timeout(8000), // FormSubmit sometimes hangs: give up and open the email app
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            business: data.business || "-",
            service: data.service,
            goal: data.goal,
            message: data.message || "-",
            _subject: subject,
            _replyto: data.email,
            _template: "table",
            _captcha: "false",
          }),
        })
        const json = await res.json()
        ok = json.success === true || json.success === "true"
      }
      if (!ok) {
        openMail()
        return
      }
      form.reset()
      setStatus({ state: "sent" })
      if (typeof window.gtag === "function") window.gtag("event", "generate_lead", { method: "brief_form" })
    } catch {
      openMail()
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t-2 border-primary bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          id="contact-title"
          kicker="05 · Contact"
          title={
            <>
              Write a brief.
              <br />
              <span className="text-brand">I’ll do the rest.</span>
            </>
          }
          intro="Tell me what you need. I reply within a day, usually sooner."
        />

        <div data-reveal="group" className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <ul className="flex flex-col border-t-2 border-primary text-lg font-semibold">
            {[
              { icon: MessageCircle, label: "WhatsApp me", href: site.whatsapp, ext: true },
              { icon: Mail, label: site.email, href: `mailto:${site.email}`, ext: false },
              { icon: FileText, label: "View my resume", href: site.resume, ext: true },
            ].map(({ icon: Icon, label, href, ext }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex min-h-16 items-center gap-3 border-b-2 border-primary transition-colors duration-200 hover:text-brand"
                >
                  <Icon className="size-5 shrink-0" aria-hidden />
                  <span className="break-all">{label}</span>
                  {ext && <ArrowUpRight className="ml-auto size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-2 border-primary bg-card p-6 shadow-[8px_8px_0_0_var(--primary)] sm:p-8">
            {status.state === "sent" ? (
              <div role="status" className="flex flex-col items-start gap-4 py-8">
                <CheckCircle2 className="size-12 text-green-700" aria-hidden />
                <h3 className="font-heading text-3xl font-extrabold tracking-tight">Brief received.</h3>
                <p className="text-lg text-muted-foreground">Thanks! I’ll read it and reply by email within a day.</p>
                <Button variant="ink" size="xl" onClick={() => setStatus({ state: "idle" })}>
                  Send another
                </Button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={onSubmit}
                onChange={(e) => {
                  const n = (e.target as unknown as HTMLInputElement).name as keyof Errors
                  if (errors[n]) setErrors((x) => ({ ...x, [n]: undefined }))
                }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                <Field name="name" label="Your name" required error={errors.name}>
                  <Input id="name" name="name" autoComplete="name" className={field} {...err("name")} />
                </Field>
                <Field name="email" label="Email" required error={errors.email}>
                  <Input id="email" name="email" type="email" autoComplete="email" className={field} {...err("email")} />
                </Field>
                <Field name="business" label="Type of business" className="sm:col-span-2">
                  <Input id="business" name="business" placeholder="e.g. café, clothing brand, startup" className={field} />
                </Field>
                <Field name="service" label="I need help with" required error={errors.service}>
                  <select id="service" name="service" defaultValue="" className={select} {...err("service")}>
                    <option value="" disabled>Pick a service</option>
                    {services.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field name="goal" label="So we can" required error={errors.goal}>
                  <select id="goal" name="goal" defaultValue="" className={select} {...err("goal")}>
                    <option value="" disabled>Pick a goal</option>
                    {goals.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </Field>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="message">Anything else?</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Timeline, budget, links you like…"
                    className="min-h-28 border-2 border-primary bg-background px-3 py-2.5 text-base md:text-base"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                  <Button type="submit" variant="brand" size="xl" disabled={status.state === "sending"}>
                    {status.state === "sending" ? (
                      <>
                        <Loader2 className="animate-spin" aria-hidden /> Sending…
                      </>
                    ) : (
                      <>
                        Send the brief <ArrowRight data-icon="inline-end" />
                      </>
                    )}
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-destructive">*</span> required
                  </p>
                </div>
                {status.state === "mailto" && (
                  <p role="status" className="border-2 border-primary bg-muted p-3 text-sm font-semibold sm:col-span-2">
                    Your email app should open with the brief filled in. Just press send. Nothing opened? Email or WhatsApp me.
                  </p>
                )}
                {status.state === "error" && (
                  <p role="alert" className="border-2 border-destructive bg-destructive/5 p-3 text-sm font-semibold text-destructive sm:col-span-2">
                    {status.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
