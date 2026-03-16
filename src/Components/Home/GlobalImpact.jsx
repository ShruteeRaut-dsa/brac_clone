import { useEffect, useRef } from "react";

const LOCATIONS = [
  { name: "Afghanistan", lat: 33.9, lng: 67.7 },
  { name: "Pakistan", lat: 30.4, lng: 69.3 },
  { name: "India", lat: 22.5, lng: 80.9 },
  { name: "Bangladesh", lat: 23.7, lng: 90.4 },
  { name: "Myanmar", lat: 17.1, lng: 96.0 },
  { name: "Philippines", lat: 12.9, lng: 121.8 },
  { name: "Indonesia", lat: -2.5, lng: 118.0 },
  { name: "Ethiopia", lat: 9.1, lng: 40.5 },
  { name: "Uganda", lat: 1.4, lng: 32.3 },
  { name: "Tanzania", lat: -6.4, lng: 34.9 },
  { name: "Sierra Leone", lat: 8.5, lng: -11.8 },
  { name: "Liberia", lat: 6.4, lng: -9.4 },
  { name: "Ghana", lat: 7.9, lng: -1.0 },
  { name: "South Sudan", lat: 6.9, lng: 31.3 },
];

export default function GlobalImpact() {
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);

  useEffect(() => {
    // Inject Leaflet CSS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(link);
    }

    const initMap = () => {
      if (leafletMapRef.current) return;
      const L = window.L;

      const map = L.map(mapRef.current, {
        center: [15, 60],
        zoom: 3,
        minZoom: 2,
        maxZoom: 8,
        zoomControl: false,
        attributionControl: false,
      });

      leafletMapRef.current = map;

      // Light grey CartoDB tiles — matches BRAC's muted map style
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap contributors © CARTO",
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // Drop markers with pulse ring
      LOCATIONS.forEach(({ name, lat, lng }) => {
        // Pulse outer ring
        L.circleMarker([lat, lng], {
          radius: 13,
          fillColor: "#e91e8c",
          color: "transparent",
          weight: 0,
          fillOpacity: 0.18,
          className: "brac-pulse",
        }).addTo(map);

        // Main pink dot
        L.circleMarker([lat, lng], {
          radius: 7,
          fillColor: "#e91e8c",
          color: "#ffffff",
          weight: 2,
          opacity: 1,
          fillOpacity: 1,
        })
          .addTo(map)
          .bindTooltip(name, {
            permanent: false,
            direction: "top",
            offset: [0, -10],
            className: "brac-tooltip",
          });
      });

      // Custom zoom control — top right
      L.control.zoom({ position: "topright" }).addTo(map);
      L.control
        .attribution({ position: "bottomright", prefix: false })
        .addTo(map);
    };

    if (window.L) {
      initMap();
    } else {
      const script = document.createElement("script");
      script.id = "leaflet-js";
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      script.onload = initMap;
      document.body.appendChild(script);
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        background: "#fff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        .leaflet-container { background: #efefef; }

        .brac-tooltip {
          background: #1a1a1a !important;
          color: #fff !important;
          border: none !important;
          border-radius: 4px !important;
          font-size: 12px !important;
          font-weight: 600 !important;
          padding: 4px 10px !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25) !important;
        }
        .brac-tooltip::before {
          border-top-color: #1a1a1a !important;
        }

        .leaflet-control-zoom {
          border: none !important;
          box-shadow: none !important;
          display: flex !important;
          flex-direction: row !important;
          gap: 8px !important;
        }
        .leaflet-control-zoom a {
          background: #2d2d2d !important;
          color: #fff !important;
          border: none !important;
          width: 40px !important;
          height: 40px !important;
          line-height: 40px !important;
          font-size: 22px !important;
          border-radius: 50% !important;
          box-shadow: 0 2px 10px rgba(0,0,0,0.35) !important;
          transition: background 0.2s !important;
        }
        .leaflet-control-zoom a:hover {
          background: #555 !important;
        }
        .leaflet-control-zoom-in {
          margin-bottom: 0 !important;
          border-bottom: none !important;
        }

        .brac-pulse {
          animation: bracPulse 2.2s ease-out infinite;
        }
        @keyframes bracPulse {
          0%   { opacity: 0.7; }
          60%  { opacity: 0.05; }
          100% { opacity: 0.7; }
        }
      `}</style>

      {/* ── Header ── */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 28px",
          borderBottom: "1px solid #eee",
          background: "#fff",
          zIndex: 1000,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="30" height="30" viewBox="0 0 40 40">
            <path d="M6 20 L20 6 L34 20 L20 34 Z" fill="#e91e8c" />
            <path d="M13 20 L20 13 L27 20 L20 27 Z" fill="#fff" />
          </svg>
          <span
            style={{
              color: "#e91e8c",
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: -0.5,
            }}
          >
            brac
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 15,
              color: "#333",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontWeight: 500,
            }}
          >
            <span style={{ fontSize: 18 }}>☰</span> Menu
          </button>
          <button
            style={{
              background: "#e91e8c",
              color: "#fff",
              border: "none",
              padding: "10px 22px",
              cursor: "pointer",
              fontSize: 15,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            ♥ Donate
          </button>
        </div>
      </header>

      {/* ── Title ── */}
      <div style={{ padding: "28px 48px 12px" }}>
        <h1
          style={{
            fontSize: 44,
            fontWeight: 900,
            margin: 0,
            color: "#1a1a1a",
            letterSpacing: -1,
          }}
        >
          GLOBAL IMPACT
        </h1>
        <p
          style={{
            color: "#555",
            fontSize: 16,
            marginTop: 6,
            marginBottom: 0,
          }}
        >
          Born in the Global South, working through Africa and Asia
        </p>
      </div>

      {/* ── Leaflet Map ── */}
      <div style={{ flex: 1, position: "relative", minHeight: 480 }}>
        <div
          ref={mapRef}
          style={{ width: "100%", height: "100%", minHeight: 480 }}
        />

        {/* Privacy badge */}
        <button
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            zIndex: 1000,
            background: "#1a1a1a",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: 4,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Privacy
        </button>
      </div>
    </div>
  );
}