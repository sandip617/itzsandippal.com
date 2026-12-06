import { useState, type FormEvent } from "react"
import { ArrowRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NEWSLETTER_URL } from "@/lib/site"

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string }

// Footer signup, on the dark footer. Posts to the MailerLite form (double opt-in).
export function Newsletter() {
  const [status, setStatus] = useState<Status>({ state: "idle" })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem("fields[email]") as HTMLInputElement).value.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ state: "error", message: "That email doesn’t look right. Check for typos." })
      ;(form.elements.namedItem("fields[email]") as HTMLElement).focus()
      return
    }
    setStatus({ state: "sending" })
    try {
      const res = await fetch(NEWSLETTER_URL, { method: "POST", body: new FormData(form) })
      const json = await res.json()
      if (!json.success) {
        setStatus({ state: "error", message: json.errors?.fields?.email?.[0] ?? "That didn’t work. Please try again." })
        return
      }
      form.reset()
      setStatus({ state: "sent" })
      if (typeof window.gtag === "function") window.gtag("event", "sign_up", { method: "newsletter" })
    } catch {
      setStatus({ state: "error", message: "Couldn’t reach the server. Please try again in a moment." })
    }
  }

  const error = status.state === "error"
  return (
    <div className="mt-12 grid gap-6 border-t-2 border-zinc-700 pt-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
      <div>
        <p className="text-xs font-bold tracking-wider text-blue-300 uppercase">Newsletter</p>
        <h3 className="mt-2 font-heading text-3xl font-extrabold tracking-tight">Not ready for a brief? Get the newsletter.</h3>
        <p className="mt-3 text-zinc-300">New projects, marketing notes and behind-the-scenes from my work. Every email has an unsubscribe link.</p>
      </div>
      <div>
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row [&>input]:sm:flex-1 [&>button]:h-12">
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input
            id="nl-email"
            name="fields[email]"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            aria-invalid={error || undefined}
            aria-describedby="nl-note"
            className="h-12 min-w-0 border-2 border-zinc-500 bg-zinc-900 px-4 text-base text-white placeholder:text-zinc-400 outline-none focus-visible:border-blue-300 focus-visible:ring-3 focus-visible:ring-blue-300/40"
          />
          <input type="hidden" name="ml-submit" value="1" />
          <input type="hidden" name="anticsrf" value="true" />
          <Button type="submit" variant="brand" size="xl" disabled={status.state === "sending"}>
            {status.state === "sending" ? (
              <>
                <Loader2 className="animate-spin" aria-hidden /> Subscribing…
              </>
            ) : (
              <>
                Subscribe <ArrowRight data-icon="inline-end" />
              </>
            )}
          </Button>
        </form>
        <p id="nl-note" role="status" aria-live="polite" className={`mt-3 text-sm ${error ? "font-semibold text-red-300" : "text-zinc-300"}`}>
          {status.state === "sent"
            ? "Almost done. Check your inbox and click the link to confirm."
            : error
              ? status.message
              : "You’ll get one email to confirm."}
        </p>
      </div>
    </div>
  )
}
