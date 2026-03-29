import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 200, suffix: "+", label: "Projects" },
  { value: 50, suffix: "+", label: "Experts" },
  { value: 8, suffix: "", label: "Years" },
  { value: 3, suffix: "", label: "Offices" },
];

const bullets = [
  "Full-stack digital expertise",
  "Results-driven approach",
  "10+ years of combined experience",
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 50;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);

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

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Images */}
          <div className="pp-reveal">
            <div className="relative">
              <img
                src="/assets/generated/about-images.dim_600x700.jpg"
                alt="About PixelPulse"
                className="w-full rounded-sm object-cover shadow-lg"
                style={{ maxHeight: "560px" }}
              />
              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 rounded-sm hidden lg:block"
                style={{ backgroundColor: "#2563eb" }}
              />
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
              ABOUT US
            </p>
            <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340] leading-tight mb-6">
              We design, build and scale digital tools
            </h2>
            <p className="pp-reveal pp-reveal-delay-2 text-gray-500 leading-relaxed mb-6">
              PixelPulse Agency is a full-service digital growth studio based in
              Noida, India. We partner with startups, SMEs, and growing brands
              to craft digital strategies that deliver measurable results. From
              brand identity to performance marketing, we do it all under one
              roof.
            </p>
            <ul className="pp-reveal pp-reveal-delay-2 space-y-3 mb-8">
              {bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-600 text-sm"
                >
                  <CheckCircle2
                    size={16}
                    style={{ color: "#2563eb", flexShrink: 0 }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="pp-reveal pp-reveal-delay-3 inline-flex items-center gap-2 text-sm font-bold text-[#2563eb] hover:gap-4 transition-all"
              data-ocid="about.link"
            >
              Learn About Us <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-pp-border">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`pp-reveal pp-reveal-delay-${i + 1} text-center`}
              data-ocid={`about.stat.${i + 1}`}
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-[#1a2340] mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
