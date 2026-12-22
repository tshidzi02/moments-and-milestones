import { useState } from "react";
import { C } from "../data/constants";
import { useApi } from "../hooks/useApi";
import { scrollTo } from "../hooks/useScrollFade";

const TIER_STYLES = {
  Bronze: { color: "#C97A00", bgClass: "tier-bronze" },
  Silver: { color: "#546E7A", bgClass: "tier-silver" },
  Gold:   { color: "#C2185B", bgClass: "tier-gold"   },
};

function TierCard({ tier, isOpen, onToggle }) {
  const { color, bgClass } = TIER_STYLES[tier.tier] || TIER_STYLES.Bronze;
  return (
    <div className={`${bgClass}`} style={{ borderRadius: 20, overflow: "hidden", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" }} onClick={onToggle}>
      {/* Header */}
      <div style={{ padding: "28px 26px 20px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <span style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color, fontWeight: 600 }}>{tier.tier}</span>
          <span style={{ fontSize: 11, background: `${color}22`, color, padding: "3px 10px", borderRadius: 12, fontWeight: 500 }}>{tier.highlight}</span>
        </div>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: C.dark, marginBottom: 4 }}>{tier.name}</h3>
        <p style={{ fontSize: 28, fontWeight: 600, color, fontFamily: "'Cormorant Garamond',serif" }}>{tier.price}</p>
      </div>

      {/* Toggle */}
      <div style={{ padding: "16px 26px 24px" }}>
        <p style={{ background: "none", border: "none", cursor: "pointer", color, fontSize: 13, fontWeight: 500, marginBottom: isOpen ? 16 : 0 }}>
          {isOpen ? "▲ Hide details" : "▼ See what's included"}
        </p>
        {isOpen && (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tier.includes.map((item, j) => (
              <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "5px 0", borderBottom: "1px solid rgba(0,0,0,0.05)", fontSize: 13, color: C.mid }}>
                <span style={{ color, marginTop: 2, flexShrink: 0 }}>✓</span>{item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Packages() {
  const { data, loading, error } = useApi("/packages");
  const packages = data?.data || {};
  const serviceKeys = Object.keys(packages);

  const [activeKey, setActiveKey] = useState(null);
  const [openTier, setOpenTier] = useState(null);

  // Set default once loaded
  const active = activeKey || serviceKeys[0];
  const pkg = packages[active];

  if (loading) return (
    <section id="packages" style={{ padding: "100px 40px", background: C.cream, textAlign: "center" }}>
      <p style={{ color: C.slate, fontStyle: "italic" }}>Loading packages…</p>
    </section>
  );

  if (error) return (
    <section id="packages" style={{ padding: "100px 40px", background: C.cream, textAlign: "center" }}>
      <p style={{ color: C.blush }}>Couldn't load packages. Please refresh or contact us directly.</p>
    </section>
  );

  return (
    <section id="packages" style={{ padding: "100px 40px", background: C.cream }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <div className="fade" style={{ textAlign: "center", marginBottom: 50 }}>
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>Bronze · Silver · Gold</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark }}>Our Packages</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "20px auto 16px" }} />
          <p style={{ color: C.mid, maxWidth: 580, margin: "0 auto 36px", lineHeight: 1.8 }}>
            Choose a service to explore the three tiers — each crafted to deliver a magical experience at every budget.
          </p>

          {/* Service tabs */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {serviceKeys.map(key => (
              <button
                key={key}
                className={`pkg-tab ${active === key ? "active" : "inactive"}`}
                onClick={() => { setActiveKey(key); setOpenTier(null); }}
              >
                {packages[key].icon} {key}
              </button>
            ))}
          </div>
        </div>

        {pkg && (
          <>
            <p className="fade" style={{ textAlign: "center", color: C.mid, fontStyle: "italic", marginBottom: 40, fontSize: 15 }}>
              {pkg.desc}
            </p>

            {/* Tier cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 48 }}>
              {pkg.tiers.map((tier, i) => (
                <TierCard
                  key={i}
                  tier={tier}
                  isOpen={openTier === i}
                  onToggle={() => setOpenTier(openTier === i ? null : i)}
                />
              ))}
            </div>
          </>
        )}

        {/* CTA */}
        <div className="fade" style={{ textAlign: "center" }}>
          <p style={{ color: C.slate, fontSize: 14, marginBottom: 16, fontStyle: "italic" }}>
            All packages include setup, labour and transport within 20 km of Johannesburg CBD.
          </p>
          <button
            onClick={() => scrollTo("contact")}
            style={{ background: C.blush, color: C.white, border: "none", padding: "13px 32px", borderRadius: 26, fontSize: 15, cursor: "pointer" }}
          >
            Book This Service ✨
          </button>
        </div>
      </div>
    </section>
  );
}
