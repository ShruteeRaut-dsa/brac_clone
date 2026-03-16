import { useState } from "react";

const cards = [
  {
    id: 1,
    type: "photo",
    img: "https://dgikh81ssvyrj.cloudfront.net/media/images/Blog_header2-ima.3d866dbe.format-avif.fill-600x400-c100.avif",
    alt: "Using rubrics to support scaling through public systems",
    tag: "Blog",
    title:
      "Using rubrics to explore pathways to scale: Navigating the Integration of Graduation into Public Systems",
  },
  {
    id: 2,
    type: "photo",
    img: "https://dgikh81ssvyrj.cloudfront.net/media/images/Dede_and_family_.2e16d0ba.format-avif.fill-600x400-c100.avif",
    alt: "Women laughing outdoors",
    tag: "Blog",
    title: "Notes from a mother, a daughter, and a grandchild",
  },
  {
    id: 3,
    type: "photo",
    img: "https://dgikh81ssvyrj.cloudfront.net/media/images/02_1-cropped.2e16d0ba.format-avif.fill-600x400-c100.avif",
    alt: "Young woman entrepreneur",
    tag: "Blog",
    title: "What happens when young women get the right opportunities?",
  },
  {
    id: 4,
    type: "photo",
    img: "https://dgikh81ssvyrj.cloudfront.net/media/images/Lego_Partnership.2e16d0ba.format-avif.fill-600x400-c100.avif",
    alt: "Children with LEGO",
    tag: "Article",
    title:
      "BRAC and the LEGO Foundation partner up to bring learning and play to 400,000 children",
  },
];

function BlogHeaderCard({ card, hovered }) {
  return (
    <div
      style={{
        height: 200,
        background: hovered ? "#1a1a1a" : "#f5f0ff",
        padding: "18px 18px 0",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.3s",
        flexShrink: 0,
      }}
    >
      {/* Blob shapes */}
      {!hovered && (
        <>
          <div
            style={{
              position: "absolute",
              bottom: -20,
              left: -10,
              width: 120,
              height: 90,
              background: "linear-gradient(135deg,#4fc3f7,#1976d2)",
              borderRadius: "60% 40% 70% 30%/50% 60% 40% 50%",
              opacity: 0.85,
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -15,
              top: 10,
              width: 80,
              height: 80,
              background: "rgba(232,0,125,0.12)",
              borderRadius: "50%",
              zIndex: 1,
            }}
          />
        </>
      )}

      {/* BLOG tag */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: hovered ? "#333" : "#fff",
          border: hovered ? "1.5px solid #555" : "1.5px solid #c8b4f5",
          borderRadius: 20,
          padding: "4px 12px",
          fontSize: 12,
          fontWeight: 700,
          color: hovered ? "#fff" : "#5a3fcf",
          marginBottom: 12,
          position: "relative",
          zIndex: 2,
          transition: "all 0.3s",
        }}
      >
        ✦ BLOG
      </div>

      {/* Header title */}
      <div
        style={{
          fontSize: 16,
          fontWeight: 800,
          color: hovered ? "#e8007d" : "#e8007d",
          lineHeight: 1.3,
          position: "relative",
          zIndex: 2,
        }}
      >
        {card.headerTitle}
      </div>
    </div>
  );
}

function Card({ card }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#1a1a1a" : "#fff",
        borderRadius: 8,
        overflow: "hidden",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered
          ? "0 16px 40px rgba(0,0,0,0.28)"
          : "0 2px 8px rgba(0,0,0,0.07)",
        transition: "background 0.3s, box-shadow 0.3s",
        flex: "1 1 0",
        minWidth: 0,
      }}
    >
      {/* Image / Header */}
      {card.type === "blog-header" ? (
        <BlogHeaderCard card={card} hovered={hovered} />
      ) : (
        <img
          src={card.img}
          alt={card.alt}
          style={{
            width: "100%",
            height: 200,
            objectFit: "cover",
            display: "block",
            flexShrink: 0,
          }}
        />
      )}

      {/* Body */}
      <div
        style={{
          padding: "16px 16px 18px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <p
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: hovered ? "#fff" : "#1a1a1a",
            lineHeight: 1.45,
            margin: 0,
            transition: "color 0.3s",
          }}
        >
          {card.title}
        </p>

        <span
          style={{
            display: "inline-block",
            background: hovered ? "#fff" : "#1a1a1a",
            color: hovered ? "#1a1a1a" : "#fff",
            fontSize: 11,
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 4,
            alignSelf: "flex-start",
            transition: "background 0.3s, color 0.3s",
          }}
        >
          {card.tag}
        </span>

        {/* Find out more — only visible on hover */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#fff",
            color: "#1a1a1a",
            border: "none",
            padding: "10px 18px",
            borderRadius: 30,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            alignSelf: "flex-start",
            marginTop: "auto",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(6px)",
            transition: "opacity 0.3s, transform 0.3s",
            pointerEvents: hovered ? "auto" : "none",
          }}
        >
          Find out more
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 8 16 12 12 16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </button>
      </div>

      {/* Bottom accent bar */}
      <div
        style={{
          height: 4,
          background: hovered ? "#e8007d" : "#1a1a1a",
          transition: "background 0.3s",
        }}
      />
    </div>
  );
}

export default function LatestFromUs() {
  return (
    <div style={{ background: "#f0efed", minHeight: "100vh", padding: "40px 32px 60px", fontFamily: "Georgia, serif" }}>
      
      {/* Title */}
      <h2
        style={{
          fontFamily: "Arial Black, sans-serif",
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 900,
          letterSpacing: -1,
          color: "#111",
          textTransform: "uppercase",
          marginBottom: 28,
        }}
      >
        Latest From Us
      </h2>

      {/* Cards Grid */}
      <div
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        {cards.map((card) => (
          <div key={card.id} style={{ flex: "1 1 220px", minWidth: 200, maxWidth: 340 }}>
            <Card card={card} />
          </div>
        ))}
      </div>
    </div>
  );
}