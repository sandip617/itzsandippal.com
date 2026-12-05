// All scroll motion lives here (MASTER motion dial 9 + pages/home.md).
// Elements opt in with data attributes; with prefers-reduced-motion nothing is touched,
// so every element renders in its final state.
import { useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger, SplitText)

const NAV = 64 // sticky navbar height (h-16)

export function useScrollMotion() {
  useLayoutEffect(() => {
    // Progress bar shows position, not decoration: kept under reduced motion too
    const progress = gsap.fromTo(
      "[data-progress]",
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } },
    )

    const mm = gsap.matchMedia()
    let lenis: Lenis | undefined
    let tick: ((t: number) => void) | undefined

    mm.add(
      { desktop: "(min-width: 1024px)", motion: "(prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean }
        if (!motion) return

        // Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync
        if (!lenis) {
          lenis = new Lenis({ anchors: true, autoRaf: false })
          lenis.on("scroll", ScrollTrigger.update)
          tick = (t) => lenis!.raf(t * 1000)
          gsap.ticker.add(tick)
          gsap.ticker.lagSmoothing(0)
        }

        // Desktop hero end frame: the photo slides to the middle of the screen while it zooms
        const toCenter = (_: number, el: Element) => {
          const r = el.getBoundingClientRect()
          return window.innerWidth / 2 - (r.left + r.width / 2)
        }

        // Hero: desktop pins and plays like a video; phones get a light parallax
        const hero = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: desktop
            ? { trigger: "#top", start: `top ${NAV}`, end: "+=90%", scrub: 0.6, pin: true, invalidateOnRefresh: true }
            : { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.6 },
        })
        hero
          .to("[data-hero-photo]", { scale: desktop ? 1.35 : 1.12, x: desktop ? toCenter : 0, y: desktop ? -40 : 0 }, 0)
          .to("[data-hero-line='1']", { xPercent: desktop ? -40 : -10, opacity: desktop ? 0 : 1 }, 0)
          .to("[data-hero-line='2']", { xPercent: desktop ? 40 : 10, opacity: desktop ? 0 : 1 }, 0)
        if (desktop) hero.to("[data-hero-fade]", { y: -60, opacity: 0 }, 0)

        // Projects: pinned sideways scroll on desktop (layout comes from .hscroll CSS)
        const track = document.querySelector<HTMLElement>("[data-hscroll-track]")
        if (desktop && track) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: "#work",
              start: `top ${NAV}`,
              end: () => `+=${distance()}`,
              scrub: 0.6,
              pin: true,
              invalidateOnRefresh: true,
            },
          })
        }

        // Section headings: word by word, scrubbed to scroll (SplitText is reverted with the context)
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" })
          gsap.from(split.words, {
            opacity: 0.1,
            yPercent: 45,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 55%", scrub: 0.5 },
          })
        })

        // Cards and blocks rise in with a stagger (skip the track when it scrolls sideways)
        gsap.utils.toArray<HTMLElement>("[data-reveal='group']").forEach((group) => {
          if (desktop && group === track) return
          gsap.from(group.children, {
            y: desktop ? 64 : 32,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          })
        })

        // Numbers count up once; the real value is in the HTML for no-JS and reduced motion
        const counters = gsap.utils.toArray<HTMLElement>("[data-count]")
        counters.forEach((el) => {
          const end = Number(el.dataset.count)
          const n = { v: 0 }
          el.textContent = "0"
          gsap.to(n, {
            v: end,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => (el.textContent = String(Math.round(n.v))),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          })
        })

        document.fonts.ready.then(() => ScrollTrigger.refresh())
        return () => counters.forEach((el) => (el.textContent = el.dataset.count ?? ""))
      },
    )

    return () => {
      mm.revert()
      progress.scrollTrigger?.kill()
      progress.kill()
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])
}
