// Adapted from 21st "Classic Header with Sheet Menu" (ln-dev7/header-17), restyled to MASTER
import { useState } from "react"
import { ArrowUpRight, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { navLinks, site } from "@/lib/site"

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex min-h-11 items-center gap-2.5 font-heading text-lg font-extrabold tracking-tight">
      <img src="/logo.svg" alt="" width={32} height={32} className="size-8" />
      Sandip Pal
    </a>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b-2 border-primary bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Brand />

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center px-3 text-sm font-semibold text-foreground/80 transition-colors duration-200 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="brand" size="lg" className="h-11 px-4">
            <a href={site.resume} target="_blank" rel="noopener">
              Resume <ArrowUpRight data-icon="inline-end" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="grid size-11 place-items-center border-2 border-primary transition-colors duration-200 hover:bg-primary hover:text-primary-foreground lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 gap-0 border-l-2 border-primary p-6">
            <SheetHeader className="mb-6 p-0 text-left">
              <SheetTitle asChild>
                <div><Brand onClick={() => setOpen(false)} /></div>
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col border-t-2 border-primary">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-border font-heading text-xl font-bold transition-colors duration-200 hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <Button asChild variant="brand" size="xl">
                <a href={site.resume} target="_blank" rel="noopener">
                  Resume <ArrowUpRight data-icon="inline-end" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* scroll progress, driven by lib/motion.ts */}
      <div aria-hidden data-progress className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left bg-brand" style={{ transform: "scaleX(0)" }} />
    </header>
  )
}
