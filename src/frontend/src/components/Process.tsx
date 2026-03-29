const steps = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "We learn about your business, goals, target audience and competition to understand exactly what you need.",
  },
  {
    num: "02",
    title: "Strategy & Plan",
    desc: "We craft a custom strategy with clear deliverables, timelines, and measurable outcomes tailored for you.",
  },
  {
    num: "03",
    title: "Create & Execute",
    desc: "Our team gets to work — designing, building, writing, and launching with precision and speed.",
  },
  {
    num: "04",
    title: "Analyse & Scale",
    desc: "We track performance, report results, and continuously optimize to keep growing your numbers.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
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
          How It Works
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
          OUR SIMPLE <span style={{ color: "#6b7280" }}>4-STEP</span> PROCESS
        </h2>
      </div>

      <div
        className="pp-reveal process-steps-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
          marginTop: "60px",
          position: "relative",
        }}
        data-ocid="process.panel"
      >
        {/* Connecting line */}
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: "12.5%",
            right: "12.5%",
            height: "1px",
            background:
              "linear-gradient(to right, transparent, rgba(255,255,255,0.1), rgba(255,255,255,0.1), transparent)",
            pointerEvents: "none",
          }}
        />
        {steps.map((s, i) => (
          <div
            key={s.num}
            style={{ padding: "28px", textAlign: "center" }}
            data-ocid={`process.item.${i + 1}`}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#13131c",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1.4rem",
                color: "#e8ff47",
                margin: "0 auto 20px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {s.num}
            </div>
            <h3
              style={{
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "#f0f0f0",
                marginBottom: "8px",
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontSize: "0.8rem",
                color: "#6b7280",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
