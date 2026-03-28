"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "Suncrest Legal made what I thought would be an overwhelming process feel manageable. Jane explained everything clearly and fought hard for my interests.",
    author: "Sarah M.",
    role: "Real Estate Client",
  },
  {
    quote: "After years of putting off estate planning, I finally found an attorney who made it simple. The team was patient, thorough, and genuinely caring.",
    author: "Michael R.",
    role: "Estate Planning Client",
  },
  {
    quote: "When my business faced a contract dispute, Suncrest Legal provided strategic guidance that saved us time and money. Highly recommend!",
    author: "Emily C.",
    role: "Business Law Client",
  },
  {
    quote: "Going through a family matter is never easy, but having Jane by my side made all the difference. Compassionate and professional throughout.",
    author: "David L.",
    role: "Family Law Client",
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            What our clients say
          </p>
        </div>

        <div className="mt-16 relative">
          <div className="mx-auto max-w-3xl">
            <div className="relative bg-card rounded-3xl p-8 sm:p-12 shadow-lg border border-border/50">
              <Quote className="absolute top-6 left-6 h-8 w-8 text-primary/20" />
              
              <div className="relative min-h-[200px] flex flex-col justify-center">
                <blockquote className="text-lg sm:text-xl text-card-foreground leading-relaxed text-center text-pretty">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>
                
                <div className="mt-8 text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    {testimonials[current].author.charAt(0)}
                  </div>
                  <p className="mt-3 font-semibold text-card-foreground">
                    {testimonials[current].author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="rounded-full h-10 w-10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      index === current 
                        ? "w-6 bg-primary" 
                        : "bg-primary/30 hover:bg-primary/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="rounded-full h-10 w-10"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
