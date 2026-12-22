import { C, IMG_COLORS, IMG_LABELS } from "../data/constants";
import { scrollTo } from "../hooks/useScrollFade";

export default function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", paddingTop: 64, paddingBottom: 120, position: "relative", display: "flex", alignItems: "center", background: C.dark, overflow: "hidden" }}>

      {/* Background image grid */}
      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 2, opacity: 0.38 }}>
        {[0, 1, 2, 6, 11, 17].map(i => (
          <div key={i} style={{ background: IMG_COLORS[i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "center", padding: 8 }}>
            <span>{IMG_LABELS[i]}</span>
          </div>
        ))}
      </div>

      {/* Gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(44,40,38,0.93) 52%, rgba(44,40,38,0.5) 100%)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "80px 40px" }}>
        <div className="fade" style={{ maxWidth: 600 }}>
          <p style={{ color: C.blush, letterSpacing: 4, textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>
            Cape Town's Boutique Event Designers
          </p>
          <h1 style={{ fontSize: 68, color: C.white, fontWeight: 300, lineHeight: 1.1, marginBottom: 20 }}>
            Moments<br />&amp; <em style={{ color: C.sand }}>Milestones</em>
          </h1>
          <p style={{ color: C.linen, fontSize: 18, lineHeight: 1.8, marginBottom: 12 }}>
            Where every detail tells your story
          </p>
          <p style={{ color: C.sand, fontSize: 15, lineHeight: 1.8, marginBottom: 36, maxWidth: 460 }}>
            Proposals · Birthdays · Valentine's · Anniversaries<br />
            Balloon Décor · Custom Cakes · Handcrafted Gifts
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("packages")}
              style={{ background: C.blush, color: C.white, border: "none", padding: "14px 32px", borderRadius: 28, fontSize: 15, cursor: "pointer" }}
            >
              View Packages
            </button>
            <button
              onClick={() => scrollTo("build-your-own")}
              style={{ background: "transparent", color: C.white, border: `1px solid rgba(223,216,197,0.5)`, padding: "14px 32px", borderRadius: 28, fontSize: 15, cursor: "pointer" }}
            >
              Build Your Own
            </button>
          </div>
        </div>
      </div>

      {/* Bottom decorative dots */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 10 }}>
        {[10, 7, 17].map((i, idx) => (
          <div
            key={idx}
            style={{ width: 52, height: 52, borderRadius: "50%", background: IMG_COLORS[i], border: `2px solid ${C.sand}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: C.white, textAlign: "center", padding: 3 }}
            onClick={() => scrollTo("gallery")}
          >
            {IMG_LABELS[i].split(" ")[0]}
          </div>
        ))}
      </div>
    </section>
  );
}
