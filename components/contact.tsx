import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contact Us
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Ready to get started?
            </p>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              We&apos;re here to help. Reach out today for a free consultation and 
              let&apos;s discuss how we can assist with your legal needs.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Phone</h3>
                  <a 
                    href="tel:+916302655286" 
                    className="mt-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 63026 55286
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Office</h3>
                  <p className="mt-1 text-muted-foreground">
                    309, 3rd Floor, Lenaine Estate<br/>
Opp. Chermas, Abids
Hyderabad - 500001<br/>
Telangana, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Hours</h3>
                  <p className="mt-1 text-muted-foreground">
                    Monday - Friday: 9am - 6pm<br />
                    Weekend consultations available
                  </p>
                </div>
              </div>
            </div>

            <Button asChild size="lg" className="mt-10 rounded-full">
              <a href="tel:+916302655286">
                <Phone className="mr-2 h-5 w-5" />
                Call Now for Free Consultation
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-square lg:aspect-[4/3] overflow-hidden rounded-3xl bg-secondary border border-border">
              <iframe
                src="https://www.google.com/maps/place/Lenaine+Estate/@17.3961883,78.4747507,17z/data=!3m2!4b1!5s0x3bcb99d8e552c9c1:0xc83c062a46057551!4m6!3m5!1s0x3bcb99d872ba6cad:0x626700777801d34b!8m2!3d17.3961832!4d78.4773256!16s%2Fg%2F11t44yr6bf?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl bg-primary/10 blur-2xl" />
            <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-primary/10 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
