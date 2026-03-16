import { useState } from "react";

const cards = [
  {
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/LMD-Education-01_CCi6f6g.2e16d0ba.format-avif.fill-600x400-c100.avif",
    stat: "145 million",
    desc: "people globally have accessed BRAC's education, healthcare, and economic development programmes to date",
  },
  {
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/psa_Fv__aKU-HD.2e16d0ba.format-avif.fill-600x400-c100.avif",
    stat: "$6 billion",
    desc: "disbursed in microloans, primarily to women, in 2024",
  },
  {
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/Screenshot_2025-_knOK4gx.2e16d0ba.format-avif.fill-600x400-c100.avif",
    stat: "15 million+",
    desc: "children have graduated from BRAC's schools and learning centres",
  },
];

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

function Card({ image, stat, desc }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{
      flex: "1 1 0",
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    }}>

      {/* Image — 300px tall, rounded top corners only */}
      <div style={{
        width: "100%",
        height: "380px",
        borderRadius: "12px 12px 0 0",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        <img
          src={image}
          alt={stat}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      </div>

      {/* White card — overlaps bottom of image by ~100px */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          backgroundColor: hovered ? "#111111" : "#ffffff",
          borderRadius: "12px",
          marginTop: "-100px",
          marginLeft: "12px",
          marginRight: "0px",
          position: "relative",
          zIndex: 2,
          padding: "28px 28px 32px 28px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          transition: "background-color 0.25s ease",
          cursor: "pointer",
          boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
        }}
      >
        {/* Stat number */}
        <div style={{
          fontSize: "clamp(2rem, 3.2vw, 2.8rem)",
          fontWeight: 700,
          color: "#e91e8c",
          lineHeight: 1.1,
        }}>
          {stat}
        </div>

        {/* Description */}
        <p style={{
          fontSize: "15px",
          lineHeight: 1.65,
          color: hovered ? "#ffffff" : "#222222",
          margin: 0,
          transition: "color 0.25s ease",
        }}>
          {desc}
        </p>

        {/* Read more button — aligned right */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: hovered ? "#ffffff" : "#1a1a2e",
              color: hovered ? "#1a1a2e" : "#ffffff",
              textDecoration: "none",
              borderRadius: 50,
              padding: "10px 10px 10px 20px",
              fontSize: 14,
              fontWeight: 600,
              transition: "background-color 0.25s ease, color 0.25s ease",
            }}
          >
            Read more
            <span style={{
              width: "32px",
              height: "32px",
              backgroundColor: hovered ? "#1a1a2e" : "#ffffff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: hovered ? "#ffffff" : "#1a1a2e",
              flexShrink: 0,
              transition: "background-color 0.25s ease, color 0.25s ease",
            }}>
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function UnlockingPotential() {
  return (
    <section style={{
      width: "100%",
      backgroundColor: "#f5f5f5",
      padding: "60px 24px 80px 24px",
      boxSizing: "border-box",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    }}>

      {/* Heading */}
      <h2 style={{
        fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
        fontWeight: 400,
        color: "#111",
        textTransform: "uppercase",
        letterSpacing: "0.02em",
        margin: "0 0 40px 0",
      }}>
        UNLOCKING POTENTIAL
      </h2>

      {/* 3-column grid */}
      <div style={{
        display: "flex",
        gap: "28px",
        alignItems: "flex-start",
      }}>
        {cards.map((card, i) => (
          <Card key={i} {...card} />
        ))}
      </div>
    </section>
  );
}