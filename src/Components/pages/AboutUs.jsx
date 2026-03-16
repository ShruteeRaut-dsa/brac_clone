import { Link } from "react-router-dom";
import "../../index.css";  // make sure this is imported so the CSS applies

export default function AboutUs() {
  return (
    <div className="aboutus-page" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      
      {/* ── BREADCRUMB ── */}
      <div
        style={{
          padding: "12px 24px",
          borderBottom: "1px solid #e8e8e8",
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "#fff",
        }}
      >
        <Link
          to="/"
          style={{
            fontSize: 14,
            color: "#111",
            textDecoration: "underline",
            fontWeight: 500,
            transition: "color 0.2s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "#e8007d")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "#111")
          }
        >
          BRAC International
        </Link>

        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#888"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>

        <span
          style={{
            fontSize: 14,
            color: "#555",
            fontWeight: 400,
          }}
        >
          About us
        </span>
      </div>

      {/* ── HERO IMAGE ── */}
      <div
        style={{
          width: "100%",
          height: "100%",
          minHeight: 500,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <img
          src="https://dgikh81ssvyrj.cloudfront.net/media/images/SARKER_PROTICK_TA.format-avif.width-1174.avifquality-50.avif"
          alt="About BRAC – smiling woman in pink"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}