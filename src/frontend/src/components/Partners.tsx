import { useEffect, useRef } from "react";

const partners = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Shopify",
  "Adobe",
  "HubSpot",
  "Salesforce",
];

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null);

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
    <section className="py-14 bg-[#f8f9fa] border-b border-pp-border" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <p className="pp-reveal text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Trusted by leading brands
        </p>
        <div className="pp-reveal flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {partners.map((name) => (
            <span
              key={name}
              className="text-lg font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-default select-none tracking-wide"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
