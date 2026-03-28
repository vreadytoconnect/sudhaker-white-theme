import { Scale, FileText, Home, Briefcase, Users, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Scale,
    title: "Civil Litigation",
    description: "Expert representation in civil disputes, from negotiation to courtroom advocacy.",
  },
  {
    icon: FileText,
    title: "Contract Law",
    description: "Drafting, reviewing, and negotiating contracts to protect your interests.",
  },
  {
    icon: Home,
    title: "Real Estate",
    description: "Guidance through property transactions, disputes, and title matters.",
  },
  {
    icon: Briefcase,
    title: "Business Law",
    description: "Helping businesses navigate legal complexities from formation to growth.",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate support for divorce, custody, and family matters.",
  },
  {
    icon: Shield,
    title: "Estate Planning",
    description: "Secure your legacy with wills, trusts, and estate administration.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Services
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Legal expertise you can trust
          </p>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We offer a comprehensive range of legal services tailored to meet your unique needs.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group relative overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
