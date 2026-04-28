import { Quote } from "lucide-react"
import { testimonials, testimonialsContent } from "../data/testimonials"

export function Testimonials() {
  return (
    <section className="border-b border-[var(--color-card-border)] bg-[var(--color-paper)]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8">
          <div className="editorial-label mb-2">{testimonialsContent.sectionLabel}</div>
          <h2 className="font-serif text-3xl font-black tracking-tight text-[var(--color-ink)] md:text-4xl">
            {testimonialsContent.title}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col rounded-[1.5rem] border border-[var(--color-card-border)] bg-[var(--color-card)] p-6"
            >
              <Quote className="mb-4 h-6 w-6 text-[var(--color-accent)]" />
              <blockquote className="flex-1 text-balance leading-relaxed text-[var(--color-copy)]">{`\u201C${testimonial.body}\u201D`}</blockquote>
              <figcaption className="mt-5 border-t border-[var(--color-card-border)] pt-5">
                <div className="font-bold text-[var(--color-ink)]">{testimonial.name}</div>
                <div className="text-xs text-[var(--color-muted-foreground)]">
                  {testimonial.location} · {testimonial.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
