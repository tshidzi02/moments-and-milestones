import { C, SERVICES, IMG_COLORS, IMG_LABELS } from "../data/constants";

export default function Services({ onServiceClick }) {
  return (
    <section id="services" style={{ padding: "100px 40px", background: C.cream }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        <div className="fade" style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>What We Create</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark, marginBottom: 16 }}>Our Services</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "0 auto 20px" }} />
          <p style={{ color: C.mid, maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
            From intimate proposals to grand celebrations — we design every detail with love and precision.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 24 }}>
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className="fade lift"
              style={{ background: C.white, borderRadius: 16, overflow: "hidden", cursor: "pointer" }}
              onClick={() => onServiceClick(s)}
            >
              {/* Image placeholder */}
              <div style={{ height: 200, background: IMG_COLORS[s.imgIdx], position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center", color: "rgba(255,255,255,0.7)" }}>
                  <div style={{ fontSize: 36, marginBottom: 6 }}>📷</div>
                  <div style={{ fontSize: 12 }}>{IMG_LABELS[s.imgIdx]}</div>
                </div>
                <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(205,172,161,0.9)", color: C.white, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 12px", borderRadius: 20 }}>
                  {s.tag}
                </div>
                <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(44,40,38,0.8)", color: C.sand, fontSize: 13, padding: "5px 12px", borderRadius: 18 }}>
                  {s.price}
                </div>
              </div>

              <div style={{ padding: "20px 22px 24px" }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: C.mid, fontSize: 14, lineHeight: 1.75 }}>{s.desc}</p>
                <button style={{ marginTop: 14, background: "none", border: `1px solid ${C.blush}`, color: C.blush, padding: "7px 16px", borderRadius: 18, fontSize: 13, cursor: "pointer" }}>
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
