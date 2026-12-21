import { C, IMG_COLORS, IMG_LABELS } from "../data/constants";
import { scrollTo } from "../hooks/useScrollFade";

export default function ServiceModal({ service, onClose }) {
  if (!service) return null;
  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(44,40,38,0.82)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
      onClick={onClose}
    >
      <div
        style={{ background: C.white, borderRadius: 20, maxWidth: 660, width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative" }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 14, right: 14, background: C.blush, border: "none", borderRadius: "50%", width: 34, height: 34, fontSize: 17, color: C.white, cursor: "pointer", zIndex: 10 }}
        >×</button>

        {/* Image placeholder */}
        <div style={{ height: 240, background: IMG_COLORS[service.imgIdx], display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "20px 20px 0 0" }}>
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.8)" }}>
            <div style={{ fontSize: 48 }}>🌸</div>
            <div style={{ fontSize: 14, marginTop: 8 }}>{IMG_LABELS[service.imgIdx]}</div>
          </div>
        </div>

        <div style={{ padding: "28px 30px" }}>
          <p style={{ color: C.blush, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{service.tag}</p>
          <h3 style={{ fontSize: 28, fontWeight: 600, color: C.dark, marginBottom: 12 }}>{service.title}</h3>
          <p style={{ color: C.mid, lineHeight: 1.8, marginBottom: 20 }}>{service.desc}</p>
          <p style={{ fontSize: 20, fontWeight: 600, color: C.dark, marginBottom: 8 }}>Starting {service.price}</p>
          <p style={{ color: C.slate, fontSize: 13, lineHeight: 1.7, marginBottom: 24 }}>
            Choose from Bronze, Silver or Gold packages — or build your own custom setup. Contact us for a personalised quote.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => { onClose(); scrollTo("packages"); }}
              style={{ flex: 1, background: "none", border: `1px solid ${C.blush}`, color: C.blush, padding: "12px", borderRadius: 24, fontSize: 14, cursor: "pointer" }}
            >
              View Packages
            </button>
            <button
              onClick={() => { onClose(); scrollTo("contact"); }}
              style={{ flex: 1, background: C.blush, color: C.white, border: "none", padding: "12px", borderRadius: 24, fontSize: 14, cursor: "pointer" }}
            >
              Book Now ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
