import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { AboutAdvocate } from "@/components/about-advocate"
import { HowWeHelp } from "@/components/how-we-help"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen width-full bg-background text-foreground">
      <Header />
      <Hero />
      <Services />
      <AboutAdvocate />
      <HowWeHelp />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
