import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

const projects = [
  {
    title: "Social Media Campaign",
    category: "Digital",
    description:
      "A high-impact social campaign for an FMCG brand that grew followers by 300% in 60 days.",
    image: "/assets/generated/portfolio-1.dim_890x664.jpg",
  },
  {
    title: "E-Commerce Growth",
    category: "Marketing",
    description:
      "Full-funnel marketing strategy for an online retailer that tripled monthly revenue in a quarter.",
    image: "/assets/generated/portfolio-2.dim_890x664.jpg",
  },
  {
    title: "Brand Identity",
    category: "Design",
    description:
      "Complete brand identity redesign for a Bangalore-based fintech startup entering new markets.",
    image: "/assets/generated/portfolio-3.dim_890x664.jpg",
  },
];

export default function Portfolio() {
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
    <section id="portfolio" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
            PORTFOLIO
          </p>
          <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340] leading-tight">
            Work we&apos;re proud of
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`pp-reveal pp-reveal-delay-${i + 1} portfolio-item rounded-sm overflow-hidden bg-white shadow-card`}
              data-ocid={`portfolio.item.${i + 1}`}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: "220px" }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="portfolio-overlay absolute inset-0 bg-[#1a2340]/70 flex items-center justify-center">
                  <a
                    href="#contact"
                    className="border border-white text-white px-5 py-2 text-sm font-semibold hover:bg-white hover:text-[#1a2340] transition-colors rounded-sm"
                  >
                    View Project
                  </a>
                </div>
              </div>
              <div className="p-6">
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm mb-3"
                  style={{ backgroundColor: "#eff6ff", color: "#2563eb" }}
                >
                  {project.category}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#1a2340] mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563eb] hover:gap-3 transition-all"
                >
                  Read More <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
