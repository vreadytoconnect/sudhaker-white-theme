import { Award, GraduationCap, Heart } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    label: "Harvard Law Graduate",
  },
  {
    icon: Award,
    label: "20+ Years Experience",
  },
  {
    icon: Heart,
    label: "Client-First Approach",
  },
]

export function AboutAdvocate() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-primary/10">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              <div className="flex h-full items-center justify-center">
                <div className="text-center p-8">
                  <div className="mx-auto h-32 w-32 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <span className="text-5xl font-bold text-primary">JD</span>
                  </div>
                  <p className="text-lg font-medium text-foreground">Jane Doe, Esq.</p>
                  <p className="text-sm text-muted-foreground">Lead Attorney</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-2xl bg-primary/20 blur-2xl" />
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              About the Advocate
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Dedicated to your success
            </p>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With over 25 years of distinguished experience in legal practice, I serve as a Senior Advocate committed to delivering effective and client-focused legal solutions. I hold a Master's degree in Law from a reputed law school and am registered with the Telangana State Bar Council.
              </p>
              <p>
                My practice spans a wide range of legal areas, including civil litigation, criminal defense, family law, property disputes, and corporate legal matters. I also represent clients before various tribunals, including the National Company Law Tribunal (NCLT) and the Debt Recovery Tribunal (DRT).
              </p>
              <p>
                I strongly believe that every case deserves dedicated attention and a strategic approach. My focus is on understanding each client's unique situation and providing practical, result-oriented legal guidance while maintaining the highest standards of professionalism and integrity.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm"
                >
                  <item.icon className="h-4 w-4 text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
