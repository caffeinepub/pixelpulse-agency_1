const items = [
  "DIGITAL MARKETING",
  "WEB DEVELOPMENT",
  "GRAPHIC DESIGN",
  "VIDEO EDITING",
  "CONTENT CREATION",
  "SEO SERVICES",
  "SOCIAL MEDIA",
  "BRAND IDENTITY",
];

export default function MarqueeBanner() {
  const doubled = [...items, ...items.map((i) => `${i}_2`)];
  return (
    <div
      style={{ background: "#e8ff47", padding: "14px 0", overflow: "hidden" }}
    >
      <div className="marquee-track">
        {doubled.map((item) => (
          <span
            key={item}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1.1rem",
              letterSpacing: "3px",
              color: "#000",
              padding: "0 28px",
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
              whiteSpace: "nowrap",
            }}
          >
            {item.replace("_2", "")}
            <span style={{ fontSize: "0.7rem" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
