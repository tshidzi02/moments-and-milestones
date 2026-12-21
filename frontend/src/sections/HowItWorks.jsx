import { C, STEPS, IMG_COLORS, IMG_LABELS } from "../data/constants";

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: "100px 40px", background: C.cream }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <div className="fade" style={{ textAlign: "center", marginBottom: 70 }}>
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>Simple Process</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark }}>How We Work Together</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "20px auto" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
          {STEPS.map((s, i) => (
            <div key={i} className="fade" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 60, fontFamily: "'Cormorant Garamond',serif", color: C.blush, opacity: 0.4, lineHeight: 1, marginBottom: 16 }}>
                {s.num}
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 600, color: C.dark, marginBottom: 14 }}>{s.title}</h3>
              <p style={{ color: C.mid, lineHeight: 1.8 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Mini showcase */}
        <div className="fade" style={{ marginTop: 60, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {[2, 6, 10, 17].map(i => (
            <div key={i} style={{ height: 150, background: IMG_COLORS[i], borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.7)", fontSize: 11, textAlign: "center", padding: 8 }}>
              {IMG_LABELS[i]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
