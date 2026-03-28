import { Phone, MessageSquare, FileCheck, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Initial Call",
    description: "Reach out to us and share your legal concerns. We listen carefully to understand your situation.",
  },
  {
    icon: MessageSquare,
    step: "02",
    title: "Free Consultation",
    description: "Meet with our advocate to discuss your case in detail and explore your legal options.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Strategy Development",
    description: "We create a customized legal strategy tailored to your specific needs and goals.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Resolution",
    description: "We work diligently to resolve your matter and achieve the best possible outcome.",
  },
]

export function HowWeHelp() {
  return (
    <section id="how-we-help" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            How We Help
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            A simple, clear process
          </p>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We&apos;ve designed our process to be straightforward and stress-free.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <div key={item.step} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
              )}
              <div className="relative bg-card rounded-2xl p-6 border border-border/50 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-4xl font-bold text-primary/20">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
