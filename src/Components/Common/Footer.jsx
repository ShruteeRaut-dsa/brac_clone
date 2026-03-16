export default function Footer() {
  return (
    <footer
      style={{
        background: "#fff",
        padding: "32px 60px 40px",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        borderTop: "1px solid #ddd",
      }}
    >
      {/* ── SOCIAL ICONS ROW ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>

        {/* Facebook */}
        <a href="https://www.facebook.com/bracworld" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}
          onMouseEnter={e => e.currentTarget.querySelector("svg").style.fill = "#e8007d"}
          onMouseLeave={e => e.currentTarget.querySelector("svg").style.fill = "#111"}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#111" style={{ transition: "fill 0.2s" }}>
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
          </svg>
        </a>

        {/* X / Twitter */}
        <a href="https://twitter.com/bracworld" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}
          onMouseEnter={e => e.currentTarget.querySelector("svg").style.fill = "#e8007d"}
          onMouseLeave={e => e.currentTarget.querySelector("svg").style.fill = "#111"}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#111" style={{ transition: "fill 0.2s" }}>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </a>

        {/* Instagram */}
        <a href="https://www.instagram.com/bracworld" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}
          onMouseEnter={e => {
            const svg = e.currentTarget.querySelector("svg");
            svg.style.stroke = "#e8007d";
            const dot = svg.querySelector("circle:last-child");
            if (dot) dot.style.fill = "#e8007d";
          }}
          onMouseLeave={e => {
            const svg = e.currentTarget.querySelector("svg");
            svg.style.stroke = "#111";
            const dot = svg.querySelector("circle:last-child");
            if (dot) dot.style.fill = "#111";
          }}
        >
          <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.2s" }}>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="#111" stroke="none" style={{ transition: "fill 0.2s" }}/>
          </svg>
        </a>

        {/* YouTube */}
        <a href="https://www.youtube.com/@bracworld" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}
          onMouseEnter={e => e.currentTarget.querySelector("svg").style.fill = "#e8007d"}
          onMouseLeave={e => e.currentTarget.querySelector("svg").style.fill = "#111"}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#111" style={{ transition: "fill 0.2s" }}>
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
            <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff"/>
          </svg>
        </a>

        {/* LinkedIn */}
        <a href="https://www.linkedin.com/company/brac" target="_blank" rel="noopener noreferrer" style={iconLinkStyle}
          onMouseEnter={e => e.currentTarget.querySelector("svg").style.fill = "#e8007d"}
          onMouseLeave={e => e.currentTarget.querySelector("svg").style.fill = "#111"}
        >
          <svg width="27" height="27" viewBox="0 0 24 24" fill="#111" style={{ transition: "fill 0.2s" }}>
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
      </div>

      {/* ── DIVIDER ── */}
      <hr style={{ border: "none", borderTop: "1px solid #ddd", marginBottom: 32 }} />

      {/* ── OFFICE ADDRESSES ── */}
      <div style={{ display: "flex", gap: 0, marginBottom: 40 }}>

        {/* Hague Office */}
        <div style={{ flex: "0 0 260px", paddingRight: 40 }}>
          <p style={officeHeadStyle}>HAGUE OFFICE</p>
          <p style={officeTextStyle}>
            Stichting BRAC International is a non-profit organisation registered in Zuid
            Hollandlaan 7, 2596 AL Den Haag, The Netherlands
          </p>
          <p style={{ ...officeTextStyle, marginTop: 6 }}>
            E:{" "}
            <a href="mailto:bi.info@brac.net" style={emailLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
              onMouseLeave={e => e.currentTarget.style.color = "#111"}
            >
              bi.info@brac.net
            </a>
          </p>
        </div>

        {/* Dhaka Office */}
        <div style={{ flex: "0 0 260px", paddingRight: 40 }}>
          <p style={officeHeadStyle}>DHAKA OFFICE</p>
          <p style={officeTextStyle}>BRAC Centre, 75 Mohakhali, Dhaka-1212, Bangladesh</p>
          <p style={{ ...officeTextStyle, marginTop: 6 }}>T: +88 02 2222 81265</p>
          <p style={{ ...officeTextStyle, marginTop: 4 }}>
            E:{" "}
            <a href="mailto:bi.info@brac.net" style={emailLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
              onMouseLeave={e => e.currentTarget.style.color = "#111"}
            >
              bi.info@brac.net
            </a>
          </p>
        </div>

        {/* Nairobi Office */}
        <div style={{ flex: "0 0 260px" }}>
          <p style={officeHeadStyle}>NAIROBI OFFICE</p>
          <p style={officeTextStyle}>FAWE House, Chania Avenue Nairobi, Kenya</p>
          <p style={{ ...officeTextStyle, marginTop: 6 }}>T: +254 202 524 266</p>
          <p style={{ ...officeTextStyle, marginTop: 4 }}>
            E:{" "}
            <a href="mailto:info.kenya@brac.net" style={emailLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
              onMouseLeave={e => e.currentTarget.style.color = "#111"}
            >
              info.kenya@brac.net
            </a>
          </p>
        </div>
      </div>

      {/* ── COPYRIGHT ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
        {/* Pink copyright circle icon */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e8007d" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9.354a4 4 0 1 0 0 5.292"/>
        </svg>
        <span style={{ fontSize: 13, color: "#444" }}>BRAC International 2026</span>
      </div>

      {/* ── BUILT BY ── */}
      <p style={{ fontSize: 13, color: "#444", margin: 0 }}>
        Built by{" "}
        <a
          href="https://www.thedev.soc"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontWeight: 700,
            color: "#111",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
          onMouseLeave={e => e.currentTarget.style.color = "#111"}
        >
          The Developer Society_
        </a>
      </p>
    </footer>
  );
}

// ── Shared styles ──
const iconLinkStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  transition: "opacity 0.2s",
};

const officeHeadStyle = {
  fontSize: 13,
  fontWeight: 700,
  color: "#111",
  margin: "0 0 8px",
  letterSpacing: 0.3,
};

const officeTextStyle = {
  fontSize: 13,
  color: "#333",
  lineHeight: 1.6,
  margin: 0,
};

const emailLinkStyle = {
  color: "#111",
  textDecoration: "underline",
  fontSize: 13,
  transition: "color 0.2s",
};