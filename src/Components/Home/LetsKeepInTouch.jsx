import { useState } from "react";

export default function LetsKeepInTouch() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (form.email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setForm({ firstName: "", lastName: "", email: "" });
    }
  };

  return (
    <footer
      style={{
        background: "#fff",
        padding: "48px 60px 56px",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        borderTop: "1px solid #eee",
      }}
    >
      <div style={{ display: "flex", gap: 0, justifyContent: "space-between" }}>

        {/* ── LEFT: Logo + Form ── */}
        <div style={{ flex: "0 0 680px", maxWidth: 680 }}>

          {/* BRAC Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            <svg width="42" height="42" viewBox="0 0 50 50" fill="none">
              <path d="M10 14 L25 8 L40 14 L44 25 L40 36 L25 42 L10 36 L6 25 Z" fill="#e8007d" opacity="0.15"/>
              <path d="M15 18 L25 13 L35 18 L38 25 L35 32 L25 37 L15 32 L12 25 Z" fill="#e8007d"/>
              <path d="M22 20 L28 23 L28 27 L22 30 L16 27 L16 23 Z" fill="#fff"/>
            </svg>
            <span style={{
              fontSize: 28, fontWeight: 900, color: "#e8007d",
              fontFamily: "Arial Black, sans-serif", letterSpacing: "-0.5px",
            }}>brac</span>
          </div>

          {/* Heading */}
          <h2 style={{
            fontSize: 28, fontWeight: 700, color: "#111",
            margin: "0 0 28px",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          }}>
            Let's keep in touch!
          </h2>

          {/* First Name + Last Name row */}
          <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>First Name</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#e8007d"}
                onBlur={e => e.target.style.borderColor = "#ccc"}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#e8007d"}
                onBlur={e => e.target.style.borderColor = "#ccc"}
              />
            </div>
          </div>

          {/* Email row */}
          <div style={{ marginBottom: 28 }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              style={{ ...inputStyle, width: "100%", boxSizing: "border-box" }}
              onFocus={e => e.target.style.borderColor = "#e8007d"}
              onBlur={e => e.target.style.borderColor = "#ccc"}
            />
          </div>

          {/* Submit button — right aligned */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleSubmit}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                background: submitted ? "#2d8c2d" : "#1a1a1a",
                color: "#fff",
                border: "none",
                padding: "14px 28px",
                borderRadius: 40,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                transition: "background 0.25s, transform 0.15s",
              }}
              onMouseEnter={e => {
                if (!submitted) e.currentTarget.style.background = "#333";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = submitted ? "#2d8c2d" : "#1a1a1a";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              {submitted ? "Submitted ✓" : "Submit"}
              {!submitted && (
                <span style={{
                  width: 28, height: 28, borderRadius: "50%",
                  border: "2px solid #fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── RIGHT: Nav columns ── */}
        <div style={{
          display: "flex",
          gap: 80,
          paddingTop: 120, // align with form fields area
          alignItems: "flex-start",
        }}>

          {/* About us column */}
          <div>
            <h3 style={colHeadStyle}>About us</h3>
            <ul style={listStyle}>
              {["Annual reports", "Donation & Privacy policy", "Our commitment to safeguarding"].map(item => (
                <li key={item}>
                  <a href="#" style={linkStyle}
                    onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
                    onMouseLeave={e => e.currentTarget.style.color = "#444"}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get involved column */}
          <div>
            <h3 style={colHeadStyle}>Get involved</h3>
            <ul style={listStyle}>
              {["Careers", "Donate"].map(item => (
                <li key={item}>
                  <a href="#" style={linkStyle}
                    onMouseEnter={e => e.currentTarget.style.color = "#e8007d"}
                    onMouseLeave={e => e.currentTarget.style.color = "#444"}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}

// ── Shared styles ──
const labelStyle = {
  display: "block",
  fontSize: 14,
  fontWeight: 500,
  color: "#222",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  fontSize: 15,
  border: "1.5px solid #ccc",
  borderRadius: 6,
  outline: "none",
  color: "#111",
  background: "#fff",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

const colHeadStyle = {
  fontSize: 16,
  fontWeight: 600,
  color: "#111",
  margin: "0 0 16px",
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const listStyle = {
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

const linkStyle = {
  fontSize: 14,
  color: "#444",
  textDecoration: "none",
  transition: "color 0.2s",
  lineHeight: 1.4,
};