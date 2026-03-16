import { useState } from "react";

const tabs = [
  {
    label: "Social development",
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/Myanmar_Client-Fisheries.format-jpeg.width-1600.jpg",
    desc: "BRAC's programmes create sustainable pathways to economic and social empowerment for people living in poverty.",
    popupAlign: "left",
  },
  {
    label: "Financial inclusion",
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/Banner_image_X1XMkcz.format-jpeg.width-1600.jpg",
    desc: "Microfinance is at the heart of BRAC's holistic approach to development.",
    popupAlign: "center-left",
  },
  {
    label: "Social enterprise",
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/Enterprise_banner-1.format-jpeg.width-1600.jpg",
    desc: "BRAC's social enterprises meet clients' needs while generating income to support our programmes.",
    popupAlign: "center-right",
  },
  {
    label: "Scaling Graduation",
    image: "https://dgikh81ssvyrj.cloudfront.net/media/images/WhatsApp_Image_2025-08-01_at_07.0.format-jpeg.width-1600.jpg",
    desc: "Building momentum to end extreme poverty by scaling the evidence-based Graduation approach through governments across Africa and Asia.",
    popupAlign: "right",
  },
];

const popupLeftMap = {
  "left":         "2%",
  "center-left":  "26%",
  "center-right": "51%",
  "right":        "66%",
};

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default function OurSolutionEcosystem() {
  const [activeTab, setActiveTab] = useState(null);
  const [imgSrc, setImgSrc] = useState(
    "https://dgikh81ssvyrj.cloudfront.net/media/images/Myanmar_Client-Fisheries.format-jpeg.width-1600.jpg"
  );
  const [imgOpacity, setImgOpacity] = useState(1);

  const handleEnter = (i) => {
    setActiveTab(i);
    setImgOpacity(0);
    setTimeout(() => {
      setImgSrc(tabs[i].image);
      setImgOpacity(1);
    }, 200);
  };

  const handleLeave = () => {
    setActiveTab(null);
    setImgOpacity(0);
    setTimeout(() => {
      setImgSrc("https://dgikh81ssvyrj.cloudfront.net/media/images/Veronica_in_the_f.format-avif.width-1174.avifquality-50.avif");
      setImgOpacity(1);
    }, 200);
  };

  const active = activeTab !== null ? tabs[activeTab] : null;

  return (
    <section style={{
      width: "100%",
      backgroundColor: "#ffffff",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
      overflow: "hidden",
    }}>

      {/* Dashed pink curve + heading */}
      <div style={{ position: "relative", width: "100%", height: "340px", backgroundColor: "#ffffff" }}>
        <svg
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible" }}
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-10,130 C200,100 400,420 800,340 C1050,280 1280,180 1460,240"
            fill="none"
            stroke="#e91e8c"
            strokeWidth="3"
            strokeDasharray="12,8"
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: "absolute", bottom: "24px", left: "60px" }}>
          <h2 style={{
            fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
            fontWeight: 400,
            color: "#111",
            textTransform: "uppercase",
            letterSpacing: "0.03em",
            margin: 0,
          }}>
            OUR SOLUTIONS ECOSYSTEM
          </h2>
        </div>
      </div>

      {/* Full-width image area */}
      <div style={{ position: "relative", width: "100%", height: "520px" }}>

        {/* Background image with smooth fade */}
        <img
          src={imgSrc}
          alt="ecosystem"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            display: "block",
            opacity: imgOpacity,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* Popup card — smooth fade in/out */}
        <div style={{
          position: "absolute",
          bottom: "80px",
          left: active ? popupLeftMap[active.popupAlign] : "2%",
          width: "340px",
          backgroundColor: "rgba(38,36,30,0.96)",
          borderRadius: "12px",
          padding: "30px 30px 26px 30px",
          color: "#ffffff",
          zIndex: 10,
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0px)" : "translateY(12px)",
          transition: "opacity 0.3s ease, transform 0.3s ease, left 0.3s ease",
          pointerEvents: active ? "auto" : "none",
        }}>
          <h3 style={{
            fontSize: "19px",
            fontWeight: 600,
            color: "#ffffff",
            margin: "0 0 14px 0",
            textAlign: "center",
            letterSpacing: "0.01em",
          }}>
            {active?.label}
          </h3>
          <p style={{
            fontSize: "14px",
            lineHeight: 1.7,
            color: "#cccccc",
            margin: "0 0 22px 0",
            textAlign: "center",
          }}>
            {active?.desc}
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <a href="#" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "transparent",
              color: "#ffffff",
              border: "2px solid #ffffff",
              textDecoration: "none",
              borderRadius: 50,
              padding: "9px 9px 9px 20px",
              fontSize: 14,
              fontWeight: 600,
              transition: "background-color 0.2s ease",
            }}>
              Read more
              <span style={{
                width: "30px",
                height: "30px",
                backgroundColor: "#ffffff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#111",
                flexShrink: 0,
              }}>
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom tab bar */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          display: "flex",
        }}>
          {tabs.map((tab, i) => (
            <button
              key={i}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={handleLeave}
              style={{
                flex: 1,
                padding: "22px 20px",
                backgroundColor: activeTab === i
                  ? "rgba(38,36,30,0.97)"
                  : "rgba(70,66,55,0.88)",
                color: "#ffffff",
                border: "none",
                borderRight: i < tabs.length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none",
                fontSize: "19px",
                fontWeight: activeTab === i ? 600 : 400,
                cursor: "pointer",
                transition: "background-color 0.25s ease, font-weight 0.2s ease",
                letterSpacing: "0.01em",
                textAlign: "center",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}