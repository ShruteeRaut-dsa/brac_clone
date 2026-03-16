import { useState } from "react";

export default function VideoHero() {
  const [playing, setPlaying] = useState(false);

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      {/* ── VIDEO HERO ── */}
      <div style={{
        position: "relative", width: "100%",
        height: "calc(100vh - 58px)", minHeight: 500,
        overflow: "hidden", background: "#111",
      }}>

        {playing ? (
          /* ── Embedded YouTube player ── */
          <iframe
            src="https://www.youtube.com/embed/DEfS5LFWSlE?autoplay=1&rel=0&modestbranding=1"
            title="BRAC – Proven solutions to end poverty"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%", border: "none",
            }}
          />
        ) : (
          <>
            {/* YouTube auto-thumbnail */}
            <img
              src="https://img.youtube.com/vi/DEfS5LFWSlE/maxresdefault.jpg"
              alt="BRAC video thumbnail"
              onError={e => { e.target.src = "https://img.youtube.com/vi/DEfS5LFWSlE/hqdefault.jpg"; }}
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "center top",
              }}
            />

            {/* Gradient overlay */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 65%)",
            }}/>

            {/* Top-left BRAC logo */}
            <div style={{
              position: "absolute", top: 32, left: 44,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <svg width="58" height="58" viewBox="0 0 50 50" fill="none">
                <path d="M15 18 L25 13 L35 18 L38 25 L35 32 L25 37 L15 32 L12 25 Z" fill="#e8007d"/>
                <path d="M22 20 L28 23 L28 27 L22 30 L16 27 L16 23 Z" fill="#fff"/>
              </svg>
              <span style={{
                fontSize: 46, fontWeight: 900, color: "#e8007d",
                fontFamily: "Arial Black, sans-serif", letterSpacing: -1,
              }}>brac</span>
            </div>

            {/* Top-right: Watch Later + Share */}
            <div style={{
              position: "absolute", top: 22, right: 70,
              display: "flex", gap: 24,
            }}>
              {[
                { label: "Watch Later", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
                { label: "Share", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg> },
              ].map(({ label, icon }) => (
                <button key={label} style={{
                  background: "none", border: "none", color: "#fff", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                  fontSize: 12, fontWeight: 600,
                }}>
                  {icon}{label}
                </button>
              ))}
            </div>

            {/* ── Pink box + Play button ── */}
            <div style={{
              position: "absolute", bottom: 64, left: 44,
              background: "#e8007d", borderRadius: 14,
              padding: "28px 28px 28px 32px", maxWidth: 570,
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
                <h1 style={{
                  color: "#fff", margin: 0,
                  fontSize: "clamp(26px, 3.8vw, 54px)",
                  fontWeight: 900,
                  fontFamily: "Arial Black, sans-serif",
                  lineHeight: 1.12, letterSpacing: -1,
                }}>
                  Proven solutions<br/>to end poverty
                </h1>

                {/* Red YouTube-style play button */}
                <button
                  onClick={() => setPlaying(true)}
                  style={{
                    flexShrink: 0, marginTop: 6,
                    background: "#ff0000", border: "none",
                    borderRadius: 10, width: 58, height: 42,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 4px 18px rgba(0,0,0,0.4)",
                    transition: "transform 0.15s, box-shadow 0.15s, background 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.background = "#cc0000"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.background = "#ff0000"; }}
                  title="Play video"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                    <polygon points="5,3 19,12 5,21"/>
                  </svg>
                </button>
              </div>
            </div>



            {/* Privacy pill */}
            <div style={{
              position: "absolute", bottom: 18, left: 0,
              background: "#1a1a1a", color: "#fff",
              padding: "8px 18px", borderRadius: "0 6px 6px 0",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              transition: "background 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "#333"}
              onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
            >
              Privacy
            </div>
          </>
        )}
      </div>
    </div>
  );
}