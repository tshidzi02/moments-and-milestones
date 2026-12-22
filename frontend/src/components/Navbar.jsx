import { C, NAV_ITEMS } from "../data/constants";
import { scrollTo } from "../hooks/useScrollFade";

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(236,228,215,0.96)", backdropFilter: "blur(10px)",
      borderBottom: `1px solid ${C.linen}`,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        <button onClick={() => scrollTo("home")} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
          <h2 style={{ fontSize: 20, color: C.dark, fontWeight: 600, lineHeight: 1 }}>Moments & Milestones</h2>
          <p style={{ fontSize: 10, color: C.slate, letterSpacing: 2.5, textTransform: "uppercase" }}>Event Company · Johannesburg</p>
        </button>

        <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
          {NAV_ITEMS.map(n => (
            <button
              key={n}
              onClick={() => scrollTo(n.toLowerCase().replace(/ /g, "-"))}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: C.mid, fontFamily: "'Jost',sans-serif" }}
            >
              {n}
            </button>
          ))}
          <a
            href="https://wa.me/27000000000"
            target="_blank" rel="noreferrer"
            style={{ background: C.blush, color: C.white, padding: "8px 18px", borderRadius: 20, fontSize: 13, textDecoration: "none", fontWeight: 500 }}
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </nav>
  );
}
