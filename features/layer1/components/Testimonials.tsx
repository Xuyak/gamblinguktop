import { Quote } from "lucide-react"
import { testimonials, testimonialsContent } from "../data/testimonials"

export function Testimonials() {
  return (
    <section className="border-b border-[#2a2a2a]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8">
          <div className="editorial-label mb-2">{testimonialsContent.sectionLabel}</div>
          <h2 className="font-serif text-3xl font-black tracking-tight md:text-4xl">{testimonialsContent.title}</h2>
        </div>

        <div className="grid gap-px border border-[#2a2a2a] bg-[#2a2a2a] md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="flex flex-col bg-[#141414] p-6">
              <Quote className="mb-4 h-6 w-6 text-[#dc2626]" />
              <blockquote className="flex-1 text-balance leading-relaxed text-white/85">{`\u201C${testimonial.body}\u201D`}</blockquote>
              <figcaption className="mt-5 border-t border-[#2a2a2a] pt-5">
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-xs text-white/50">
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
