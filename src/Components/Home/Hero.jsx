import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    image:
      "https://dgikh81ssvyrj.cloudfront.net/media/images/Veronica_in_the_f.format-avif.width-1174.avifquality-50.avif",
    title: "Always a way to realise potential",
    desc: "We work hard to address the causes, not merely the symptoms, of deeply entrenched social injustice, poverty and hunger, focusing on the long-term development of human potential.",
  },
  {
    image:
      "https://dgikh81ssvyrj.cloudfront.net/media/images/999bbe6f-ff6b-431.format-avif.width-1174.avifquality-50.avif",
    title: "Always a way to realise potential",
    desc: "We work hard to address the causes, not merely the symptoms, of deeply entrenched social injustice, poverty and hunger, focusing on the long-term development of human potential.",
  },
];

export default function Hero() {
  const sliderRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePrev = () => sliderRef.current.slickPrev();
  const handleNext = () => sliderRef.current.slickNext();
  const handlePause = () => {
    if (isPlaying) {
      sliderRef.current.slickPause();
      setIsPlaying(false);
    } else {
      sliderRef.current.slickPlay();
      setIsPlaying(true);
    }
  };

  const settings = {
    dots: true, // kept same
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
  };

  return (
    <>
      <style>{`
        .hero-slider .slick-dots {
          display: none !important;
        }

        .hero-slider .slick-slider,
        .hero-slider .slick-list,
        .hero-slider .slick-track {
          height: 620px !important;
        }

        .hero-slider .slick-slide > div {
          height: 620px;
        }

        .hero-slider .slick-prev,
        .hero-slider .slick-next {
          display: none !important;
        }

        html, body {
          overflow-x: hidden !important;
          max-width: 100vw !important;
        }

        .hero-bottom-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          z-index: 10;
          pointer-events: none;
          display: block;
          line-height: 0;
        }
      `}</style>

      <section
        className="hero-slider"
        style={{
          position: "relative",
          width: "100vw",
          height: 620,
          overflow: "hidden",
          margin: 0,
          padding: 0,
        }}
      >
        <Slider ref={sliderRef} {...settings}>
          {slides.map((slide, i) => (
            <div key={i}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 620,
                }}
              >
                <img
                  src={slide.image}
                  alt={`slide-${i}`}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: 700,
                    maxWidth: "40%",
                    height: "50%",
                    background: "rgba(255,255,255,0.82)",
                    borderBottomRightRadius: 120,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "40px 60px 40px 48px",
                  }}
                >
                  <div>
                    <h1
                      style={{
                        fontSize: "clamp(1.8rem, 3vw, 3rem)",
                        fontWeight: 900,
                        lineHeight: 1.08,
                        color: "#111",
                        margin: "0 0 20px",
                        textTransform: "uppercase",
                      }}
                    >
                      {slide.title}
                    </h1>

                    <p
                      style={{
                        fontSize: "clamp(0.9rem, 1.1vw, 1rem)",
                        lineHeight: 1.7,
                        color: "#333",
                        margin: 0,
                      }}
                    >
                      {slide.desc}
                    </p>
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <a
                      href="/about"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        background: "#1a1a2e",
                        color: "#fff",
                        textDecoration: "none",
                        borderRadius: 50,
                        padding: "12px 22px",
                        fontSize: 15,
                        fontWeight: 600,
                      }}
                    >
                      Learn more
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/*
          Diagonal slide cut — starts HIGH on the left (~y=10),
          slides diagonally DOWN to the right (~y=100),
          with a very slight gentle curve (not sharp, not wavy).
          Exactly like the screenshot: a smooth diagonal ramp left-high → right-low.
        */}
        <svg
          className="hero-bottom-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          height="120"
        >
          <path
            d="M0,10 C400,20 900,110 1440,100 L1440,120 L0,120 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Controls */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            right: 100,
            zIndex: 30,
            display: "flex",
            gap: 10,
          }}
        >
          <button onClick={handlePause} style={circleBtn}>
            {isPlaying ? "||" : "▶"}
          </button>
          <button onClick={handlePrev} style={circleBtn}>◀</button>
          <button onClick={handleNext} style={circleBtn}>▶</button>
        </div>
      </section>
    </>
  );
}

const circleBtn = {
  width: 44,
  height: 44,
  borderRadius: "50%",
  background: "rgba(30,30,30,0.7)",
  border: "none",
  color: "#fff",
  cursor: "pointer",
};