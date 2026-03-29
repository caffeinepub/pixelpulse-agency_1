import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    city: "Mumbai",
    text: "PixelPulse transformed our online presence completely. Our leads doubled in 3 months. The team was responsive, creative, and truly understood our vision.",
    rating: 5,
    initials: "RS",
  },
  {
    name: "Priya Patel",
    city: "Delhi",
    text: "The team is incredibly professional. They delivered beyond our expectations every time. The quality of work and attention to detail is outstanding.",
    rating: 5,
    initials: "PP",
  },
  {
    name: "Amit Kumar",
    city: "Bangalore",
    text: "Best digital agency we've worked with. ROI was 5x within the first quarter. They know exactly how to drive growth in the Indian market.",
    rating: 5,
    initials: "AK",
  },
  {
    name: "Sneha Gupta",
    city: "Pune",
    text: "Exceptional work quality and always on time. Highly recommend PixelPulse to any startup looking to establish a strong digital presence.",
    rating: 5,
    initials: "SG",
  },
  {
    name: "Vikram Singh",
    city: "Hyderabad",
    text: "They understood our vision perfectly and brought it to life with stunning design. Our brand has never looked better — truly world-class work.",
    rating: 5,
    initials: "VS",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const prev = () =>
    setActive((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((i) => (i + 1) % testimonials.length);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    const els = ref.current?.querySelectorAll(".pp-reveal");
    if (els) {
      for (const el of els) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-24 bg-[#f8f9fa]" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-14">
          <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
            TESTIMONIALS
          </p>
          <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340]">
            What clients say
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div
            className="pp-reveal bg-white rounded-sm shadow-card p-10 md:p-14 text-center"
            data-ocid="testimonials.card"
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static star rating
                <Star key={i} size={16} fill="#2563eb" stroke="none" />
              ))}
            </div>

            <blockquote className="font-heading text-xl md:text-2xl text-[#1a2340] font-medium leading-relaxed mb-8">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-1">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm mb-1"
                style={{ backgroundColor: "#2563eb" }}
              >
                {t.initials}
              </div>
              <p className="font-bold text-[#1a2340] text-sm">{t.name}</p>
              <p className="text-gray-400 text-xs">{t.city}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 rounded-full border border-pp-border flex items-center justify-center text-gray-500 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
              aria-label="Previous"
              data-ocid="testimonials.pagination_prev"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  // biome-ignore lint/suspicious/noArrayIndexKey: static testimonial dots
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active ? "bg-[#2563eb] w-6" : "bg-gray-300"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="w-10 h-10 rounded-full border border-pp-border flex items-center justify-center text-gray-500 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
              aria-label="Next"
              data-ocid="testimonials.pagination_next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
