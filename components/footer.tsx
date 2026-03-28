import { Phone } from "lucide-react"

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#how-we-help", label: "How We Help" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-foreground py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          <a href="#" className="flex items-center gap-2">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary overflow-hidden">
  <img 
    src="/logo.png" 
    alt="Suncrest Legal Logo" 
    className="h-full w-full object-cover"
  />
</div>
            <span className="text-xl font-semibold text-background">Suncrest Legal</span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a 
            href="tel:+916302655286" 
            className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
          >
            <Phone className="h-4 w-4" />
            +91 63026 55286
          </a>

          <div className="w-full border-t border-background/10 pt-8 text-center">
            <p className="text-sm text-background/50">
              © {new Date().getFullYear()} Suncrest Legal. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
