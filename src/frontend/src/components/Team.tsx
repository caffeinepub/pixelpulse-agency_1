import { Dribbble, Instagram, Linkedin, Twitter } from "lucide-react";
import { useEffect, useRef } from "react";

const team = [
  {
    name: "Janet Walker",
    role: "Consultant",
    image: "/assets/generated/team-janet.dim_400x500.jpg",
  },
  {
    name: "David Green",
    role: "Web Designer",
    image: "/assets/generated/team-david.dim_400x500.jpg",
  },
  {
    name: "Andy Jones",
    role: "Designer",
    image: "/assets/generated/team-andy.dim_400x500.jpg",
  },
  {
    name: "Amanda Carter",
    role: "Project Manager",
    image: "/assets/generated/team-amanda.dim_400x500.jpg",
  },
];

export default function Team() {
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
    <section id="team" className="py-24 bg-[#f8f9fa]" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
              EXPERTS
            </p>
            <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340] leading-tight">
              Our consulting team
              <br />
              drives your success
            </h2>
          </div>
          <div className="pp-reveal pp-reveal-delay-2 flex flex-col items-start md:items-end gap-2">
            <p className="text-gray-500 text-sm max-w-xs text-left md:text-right">
              A dedicated team of digital specialists ready to take your brand
              to the next level.
            </p>
            <a
              href="#contact"
              className="text-sm font-bold text-[#2563eb] hover:underline inline-flex items-center gap-1"
              data-ocid="team.link"
            >
              Meet The Team →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`pp-reveal pp-reveal-delay-${i + 1} team-card bg-white rounded-sm overflow-hidden shadow-card group`}
              data-ocid={`team.card.${i + 1}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ height: "280px" }}
                />
                {/* Social links overlay */}
                <div className="social-links absolute bottom-0 left-0 right-0 bg-[#2563eb] py-3 flex justify-center gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-white/70 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={15} />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-white/70 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={15} />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-white/70 transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter size={15} />
                  </a>
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-white/70 transition-colors"
                    aria-label="Dribbble"
                  >
                    <Dribbble size={15} />
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-[#1a2340] text-base">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-xs mt-0.5">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
