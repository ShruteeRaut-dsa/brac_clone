import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/Logo_BRAC.jpg";

const BracLogoSVG = () => (
  <div style={{ display: "flex", alignItems: "center" }}>
    <img
      src={Logo}
      alt="BRAC Logo"
      style={{
        height: "44px",
        width: "auto",
        objectFit: "contain",
      }}
    />
  </div>
);

const navItems = [
  { label: "About us", hasDropdown: true },
  { label: "Solutions ecosystem", hasDropdown: true },
  { label: "Global impact", hasDropdown: true },
  { label: "Stay informed", hasDropdown: true },
  { label: "Careers", hasDropdown: false },
  { label: "Partner with us", hasDropdown: false },
];

const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const DonateIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default function Navbar() {
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#ffffff",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
          borderBottom: "1px solid #e8e8e8",
        }}
      >
        {/* Logo */}
        <div style={{ padding: "12px 0" }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <BracLogoSVG />
          </Link>
        </div>

        {/* Right Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0 20px",
              color: "#333",
              display: "flex",
              alignItems: "center",
              height: "64px",
            }}
          >
            <SearchIcon />
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#1a1a2e",
              color: "#ffffff",
              padding: "0 20px",
              height: "64px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            <GlobeIcon />
            <span>BRAC International</span>
            <ChevronIcon />
          </div>

          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#e91e8c",
              color: "#ffffff",
              border: "none",
              padding: "0 24px",
              height: "64px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "600",
              letterSpacing: "0.2px",
            }}
          >
            <DonateIcon />
            <span>Donate</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: "0 32px",
        }}
      >
        {navItems.map((item) => (
          <div
            key={item.label}
            onMouseEnter={() => setHoveredItem(item.label)}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "16px 20px",
              fontSize: "14px",
              fontWeight: "500",
              color: hoveredItem === item.label ? "#e91e8c" : "#222",
              cursor: "pointer",
              borderBottom:
                hoveredItem === item.label
                  ? "2px solid #e91e8c"
                  : "2px solid transparent",
              transition: "color 0.15s, border-color 0.15s",
              whiteSpace: "nowrap",
            }}
          >
            {item.label === "About us" ? (
              <Link
                to="/aboutus"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {item.label}
              </Link>
            ) : (
              item.label
            )}

            {item.hasDropdown && (
              <span
                style={{
                  color:
                    hoveredItem === item.label ? "#e91e8c" : "#555",
                  marginTop: "1px",
                }}
              >
                +
              </span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}