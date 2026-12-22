// Hero: built to MASTER + pages/home.md (21st AI generation unavailable on this account)
import { ArrowDown, ArrowRight } from "lucide-react";

import photo640 from "@/assets/sandip-640.webp";
import photo1050 from "@/assets/sandip-1050.webp";
import { Button } from "@/components/ui/button";

// tw-animate-css entrance; global reduced-motion rule makes it instant
const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 md:pt-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:pt-8 lg:pb-12"
    >
      <p
        className={`${enter} inline-flex items-center gap-2.5 self-start border-2 border-primary bg-card px-3 py-1.5 text-sm font-semibold`}
      >
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2.5 rounded-full bg-green-600" />
        </span>
        Open to internships, freelance &amp; collabs
      </p>

      <h1
        id="hero-title"
        className={`${enter} mt-6 font-heading text-[clamp(3rem,8.6vw,8rem)] leading-[0.9] font-extrabold tracking-[-0.045em] delay-100`}
      >
        <span data-hero-line="1" className="mb-3 block text-[0.42em] leading-none tracking-[-0.03em]">
          Sandip Pal
        </span>
        <span data-hero-line="1" className="block">
          Marketing mind.
        </span>
        <span data-hero-line="2" className="block">
          <span className="text-brand">AI-built</span> proof.
        </span>
      </h1>

      <div className="mt-10 grid items-center gap-10 md:grid-cols-[1.4fr_1fr] lg:mt-14 lg:gap-16">
        <div data-hero-fade>
          <p
            className={`${enter} max-w-xl text-lg leading-relaxed text-muted-foreground delay-200 md:text-xl`}
          >
            I’m{" "}
            <strong className="font-semibold text-foreground">
              Sandip Pal
            </strong>
            . I think like a
            marketer, and I build with AI myself: campaigns, content, and the
            websites and apps behind them.
          </p>

          <div
            className={`${enter} mt-8 flex flex-col gap-3 delay-300 sm:flex-row`}
          >
            <Button asChild variant="brand" size="xl">
              <a href="#work">
                See what I built <ArrowDown data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="ink" size="xl">
              <a href="#contact">
                Start a brief <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </div>

        <div
          data-hero-photo
          className={`relative mx-auto w-full max-w-sm md:mr-0 lg:max-w-[min(24rem,calc(100svh-26rem))]`}
        >
          <figure className={`${enter} relative delay-200`}>
            <img
              src={photo1050}
              srcSet={`${photo640} 640w, ${photo1050} 1050w`}
              sizes="(min-width: 768px) 384px, 90vw"
              width={1050}
              height={1400}
              alt="Sandip Pal in a blue blazer, smiling outdoors"
              fetchPriority="high"
              className="aspect-square w-full border-2 border-primary object-cover object-[center_78%] shadow-[8px_8px_0_0_var(--primary)]"
            />
            <figcaption className="absolute -bottom-4 left-4 border-2 border-primary bg-brand px-3 py-1.5 text-sm font-bold text-brand-foreground">
              Marketer &amp; AI builder
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
