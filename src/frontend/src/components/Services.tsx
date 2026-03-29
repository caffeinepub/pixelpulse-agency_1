import { ArrowRight, Lightbulb, Monitor, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: Monitor,
    title: "Web Design",
    description:
      "We craft beautiful, high-converting websites tailored to your brand and goals. Every pixel is intentional, every interaction purposeful.",
  },
  {
    icon: Lightbulb,
    title: "Brand Strategy",
    description:
      "Strategic brand identity that resonates with your audience and drives loyalty. We build brands that stand out and endure.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Data-driven campaigns that grow your reach, traffic, and revenue. From SEO to paid ads, we deliver measurable results.",
  },
];

export default function Services() {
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
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
            OUR SERVICES
          </p>
          <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340] leading-tight">
            Empowering you and your business
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className={`pp-reveal pp-reveal-delay-${i + 1} service-card p-8 rounded-sm bg-white`}
              data-ocid={`services.card.${i + 1}`}
            >
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center mb-6"
                style={{ backgroundColor: "#eff6ff" }}
              >
                <svc.icon size={22} style={{ color: "#2563eb" }} />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1a2340] mb-3">
                {svc.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {svc.description}
              </p>
              <a href="#contact" className="arrow-link">
                Learn More <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
