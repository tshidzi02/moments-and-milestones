import { C, NAV_ITEMS } from "../data/constants";
import { scrollTo } from "../hooks/useScrollFade";

export default function Footer() {
  return (
    <footer style={{ background: "#1A1715", padding: "50px 40px 28px", textAlign: "center" }}>
      <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: C.linen, marginBottom: 6 }}>
        Moments & Milestones
      </h3>
      <p style={{ color: C.slate, fontSize: 12, marginBottom: 24 }}>Event Company · Johannesburg, South Africa</p>

      <div style={{ display: "flex", justifyContent: "center", gap: 28, flexWrap: "wrap", marginBottom: 24 }}>
        {NAV_ITEMS.map(n => (
          <button
            key={n}
            onClick={() => scrollTo(n.toLowerCase().replace(/ /g, "-"))}
            style={{ background: "none", border: "none", color: C.slate, cursor: "pointer", fontSize: 12 }}
          >
            {n}
          </button>
        ))}
      </div>

      <div style={{ width: 50, height: 1, background: "rgba(159,172,157,0.25)", margin: "0 auto 18px" }} />
      <p style={{ color: "rgba(137,153,154,0.6)", fontSize: 11 }}>
        © {new Date().getFullYear()} Moments & Milestones · All rights reserved · Crafted with love in Johannesburg
      </p>
    </footer>
  );
}
