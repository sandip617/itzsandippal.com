import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { FourPs } from "@/components/site/four-ps"
import { Hero } from "@/components/site/hero"
import { Projects } from "@/components/site/projects"
import { Services } from "@/components/site/services"
import { Navbar } from "@/components/site/navbar"
import { Playbook } from "@/components/site/playbook"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { useScrollMotion } from "@/lib/motion"

export default function App() {
  useScrollMotion()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Services />
        <FourPs />
        <Playbook />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
