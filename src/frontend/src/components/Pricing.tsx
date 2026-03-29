type Plan = {
  name: string;
  price: string;
  featured: boolean;
  features: { text: string; on: boolean }[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "9,999",
    featured: false,
    features: [
      { text: "Social Media (2 Platforms)", on: true },
      { text: "12 Graphics / Month", on: true },
      { text: "8 Posts / Month", on: true },
      { text: "Basic SEO", on: true },
      { text: "Monthly Report", on: true },
      { text: "Video Editing", on: false },
      { text: "Paid Ad Management", on: false },
      { text: "Website Development", on: false },
    ],
  },
  {
    name: "Growth",
    price: "24,999",
    featured: true,
    features: [
      { text: "Social Media (4 Platforms)", on: true },
      { text: "30 Graphics / Month", on: true },
      { text: "20 Posts / Month", on: true },
      { text: "Full SEO + Blog Writing", on: true },
      { text: "4 Reels / Videos Edited", on: true },
      { text: "Ad Campaign Management", on: true },
      { text: "Weekly Report", on: true },
      { text: "Website Development", on: false },
    ],
  },
  {
    name: "Elite",
    price: "49,999",
    featured: false,
    features: [
      { text: "All Platforms Managed", on: true },
      { text: "Unlimited Graphics", on: true },
      { text: "Unlimited Posts", on: true },
      { text: "Full SEO + Content", on: true },
      { text: "12 Videos Edited/Month", on: true },
      { text: "Full Ad Management", on: true },
      { text: "Website + Landing Pages", on: true },
      { text: "Dedicated Account Manager", on: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ padding: "100px 6%", background: "#0e0e14" }}
    >
      <div style={{ textAlign: "center" }} className="pp-reveal">
        <span
          style={{
            display: "inline-block",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#e8ff47",
            marginBottom: "16px",
          }}
        >
          Pricing Plans
        </span>
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            lineHeight: 1,
            letterSpacing: "2px",
            color: "#f0f0f0",
            margin: 0,
          }}
        >
          SIMPLE <span style={{ color: "#6b7280" }}>TRANSPARENT</span>
          <br />
          PRICING
        </h2>
        <p style={{ color: "#6b7280", marginTop: "12px", fontSize: "0.9rem" }}>
          No hidden charges. No surprises. Just results.
        </p>
      </div>

      <div
        className="pp-reveal pricing-grid-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "56px",
        }}
        data-ocid="pricing.panel"
      >
        {plans.map((plan, i) => (
          <PriceCard key={plan.name} plan={plan} index={i} />
        ))}
      </div>
    </section>
  );
}

function PriceCard({ plan, index }: { plan: Plan; index: number }) {
  if (plan.featured) {
    return (
      <div
        className="featured-glow-border cursor-scale"
        style={{ position: "relative", transition: "transform 0.3s" }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform =
            "translateY(-6px)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "";
        }}
        data-ocid={`pricing.item.${index + 1}`}
      >
        <div
          style={{
            background: "#13131c",
            borderRadius: "18px",
            padding: "36px 30px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-13px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "#e8ff47",
              color: "#000",
              fontSize: "0.7rem",
              fontWeight: 800,
              letterSpacing: "1px",
              padding: "4px 14px",
              borderRadius: "20px",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            MOST POPULAR
          </div>
          <PriceCardContent plan={plan} index={index} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="cursor-scale"
      style={{
        background: "#13131c",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "18px",
        padding: "36px 30px",
        position: "relative",
        transition: "transform 0.3s, box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-6px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 20px 50px rgba(0,0,0,0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "";
      }}
      data-ocid={`pricing.item.${index + 1}`}
    >
      <PriceCardContent plan={plan} index={index} />
    </div>
  );
}

function PriceCardContent({ plan, index }: { plan: Plan; index: number }) {
  return (
    <>
      <div
        style={{
          fontSize: "0.8rem",
          fontWeight: 700,
          color: "#6b7280",
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginBottom: "12px",
        }}
      >
        {plan.name}
      </div>
      <div
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "3.2rem",
          color: "#f0f0f0",
          letterSpacing: "1px",
          lineHeight: 1,
        }}
      >
        <sup
          style={{
            fontSize: "1.2rem",
            verticalAlign: "top",
            marginTop: "10px",
            display: "inline-block",
          }}
        >
          ₹
        </sup>
        {plan.price}
        <sub
          style={{
            fontSize: "0.9rem",
            color: "#6b7280",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 400,
          }}
        >
          /mo
        </sub>
      </div>
      <div
        style={{
          height: "1px",
          background: "rgba(255,255,255,0.07)",
          margin: "24px 0",
        }}
      />
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {plan.features.map((f) => (
          <li
            key={f.text}
            style={{
              fontSize: "0.85rem",
              color: f.on ? "#6b7280" : "#2a2a2a",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span
              style={{
                color: f.on ? "#3dffc0" : "#2a2a2a",
                fontSize: "0.8rem",
                flexShrink: 0,
              }}
            >
              {f.on ? "✓" : "✗"}
            </span>
            {f.text}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        style={{
          display: "block",
          width: "100%",
          padding: "14px",
          borderRadius: "8px",
          fontWeight: 700,
          fontSize: "0.88rem",
          textAlign: "center",
          textDecoration: "none",
          marginTop: "28px",
          transition: "all 0.2s",
          boxSizing: "border-box",
          ...(plan.featured
            ? { background: "#e8ff47", color: "#000" }
            : { border: "1px solid rgba(255,255,255,0.12)", color: "#f0f0f0" }),
        }}
        onMouseEnter={(e) => {
          if (plan.featured) {
            e.currentTarget.style.boxShadow =
              "0 8px 24px rgba(232,255,71,0.35)";
            e.currentTarget.style.transform = "translateY(-2px)";
          } else {
            e.currentTarget.style.borderColor = "#e8ff47";
            e.currentTarget.style.color = "#e8ff47";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "";
          e.currentTarget.style.transform = "";
          if (!plan.featured) {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
            e.currentTarget.style.color = "#f0f0f0";
          }
        }}
        data-ocid={`pricing.primary_button.${index + 1}`}
      >
        GET STARTED
      </a>
    </>
  );
}
