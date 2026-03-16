const ArrowRightIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function WhoWeAre() {
  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#f5f5f5",
        padding: "80px 20px 90px 20px",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Heading */}
      <h2
        style={{
          fontSize: "clamp(2.4rem, 5vw, 4rem)",
          fontWeight: 400,
          color: "#111",
          textAlign: "center",
          letterSpacing: "0.04em",
          margin: "0 0 40px 0",
          textTransform: "uppercase",
        }}
      >
        WHO WE ARE
      </h2>

      {/* Body text */}
      <p
        style={{
          maxWidth: "860px",
          margin: "0 auto 56px auto",
          fontSize: "clamp(1rem, 1.2vw, 1.15rem)",
          lineHeight: 1.75,
          color: "#222",
          textAlign: "center",
          fontWeight: 400,
        }}
      >
        BRAC is a global leader in pioneering and scaling proven poverty solutions. Founded in 1972 in post-war Bangladesh as a small relief effort, we are now the world's largest Global South-led development organisation. We equip vulnerable people with the tools, opportunities, and skills to lift themselves out of poverty and reach their potential. Our holistic, entrepreneurial approaches operate across Asia and Africa, and have reached over 145 million people.
      </p>

      {/* Our story button */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <a
          href="/our-story"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            backgroundColor: "#1a1a2e",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "50px",
            padding: "10px 10px 10px 28px",
            fontSize: "17px",
            fontWeight: 600,
            letterSpacing: "0.01em",
          }}
        >
          Our story
          <span
            style={{
              width: "42px",
              height: "42px",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#1a1a2e",
              flexShrink: 0,
            }}
          >
            <ArrowRightIcon />
          </span>
        </a>
      </div>
    </section>
  );
}