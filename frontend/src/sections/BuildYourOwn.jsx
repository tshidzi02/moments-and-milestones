import { useState } from "react";
import { C } from "../data/constants";
import { useApi } from "../hooks/useApi";
import { scrollTo } from "../hooks/useScrollFade";

export default function BuildYourOwn() {
  const { data, loading } = useApi("/packages/byo");
  const byoItems = data?.data || {};
  const categories = Object.keys(byoItems);

  const [cat, setCat] = useState(null);
  const [selected, setSelected] = useState({});

  const activeCategory = cat || categories[0];

  const toggle = (catKey, item) => {
    const key = `${catKey}||${item.name}`;
    setSelected(prev => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = { ...item, category: catKey };
      return next;
    });
  };

  const selectedList = Object.values(selected);
  const itemsTotal = selectedList.reduce((sum, item) => sum + (item.value || 0), 0);
  const labourIncluded = selectedList.some(i => i.name === "Labour/transport base");
  const grandTotal = itemsTotal + (labourIncluded ? 0 : 300);

  const buildEnquiryPayload = () => ({
    eventType: "Custom / Build Your Own",
    customItems: selectedList.map(i => ({ name: i.name, price: i.price })),
    estimatedTotal: `R${grandTotal.toLocaleString()}`,
    source: "build-your-own",
  });

  if (loading) return (
    <section id="build-your-own" style={{ padding: "100px 40px", background: C.sand, textAlign: "center" }}>
      <p style={{ color: C.slate, fontStyle: "italic" }}>Loading options…</p>
    </section>
  );

  return (
    <section id="build-your-own" style={{ padding: "100px 40px", background: C.sand }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div className="fade" style={{ textAlign: "center", marginBottom: 50 }}>
          <p style={{ color: C.slate, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>Fully Customisable</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark }}>Build Your Own Package</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "20px auto 16px" }} />
          <p style={{ color: C.mid, maxWidth: 580, margin: "0 auto", lineHeight: 1.8 }}>
            Want something unique? Pick exactly what you want — we'll put it together. A R300 labour & transport base fee applies unless already selected.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>

          {/* Left — categories + items */}
          <div>
            {/* Category tabs */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
              {categories.map(c => (
                <button key={c} className={`pkg-tab ${activeCategory === c ? "active" : "inactive"}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>

            {/* Items */}
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {(byoItems[activeCategory] || []).map((item, i) => {
                const key = `${activeCategory}||${item.name}`;
                const isSel = !!selected[key];
                return (
                  <button key={i} className={`addontag ${isSel ? "sel" : ""}`} onClick={() => toggle(activeCategory, item)}>
                    {isSel ? "✓ " : ""}{item.name} <strong style={{ marginLeft: 4 }}>{item.price}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right — live cart */}
          <div style={{ background: C.white, borderRadius: 18, padding: "26px 24px", position: "sticky", top: 80, boxShadow: "0 8px 30px rgba(44,40,38,0.1)" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: C.dark, marginBottom: 16 }}>Your Selection</h3>

            {selectedList.length === 0 ? (
              <p style={{ color: C.slate, fontSize: 14, fontStyle: "italic" }}>No items selected. Click items on the left to add them.</p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0, marginBottom: 16, maxHeight: 320, overflowY: "auto" }}>
                {selectedList.map((item, i) => (
                  <li key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${C.linen}`, fontSize: 13, color: C.mid }}>
                    <span style={{ flex: 1, marginRight: 8 }}>{item.name}</span>
                    <span style={{ color: C.blush, fontWeight: 500, flexShrink: 0 }}>{item.price}</span>
                    <button
                      onClick={() => toggle(item.category, item)}
                      style={{ background: "none", border: "none", color: C.slate, cursor: "pointer", fontSize: 16, marginLeft: 8, lineHeight: 1 }}
                    >×</button>
                  </li>
                ))}
                {!labourIncluded && (
                  <li style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.linen}`, fontSize: 13, color: C.slate, fontStyle: "italic" }}>
                    <span>Labour & transport base</span>
                    <span>R300</span>
                  </li>
                )}
              </ul>
            )}

            {/* Total */}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 0", borderTop: `2px solid ${C.blush}`, marginTop: 4 }}>
              <strong style={{ color: C.dark }}>Estimated Total</strong>
              <strong style={{ color: C.blush, fontSize: 20 }}>R{grandTotal.toLocaleString()}</strong>
            </div>
            <p style={{ fontSize: 11, color: C.slate, marginTop: 6, fontStyle: "italic" }}>Estimates only. Contact us for a final quote.</p>

            <button
              onClick={() => {
                // Store BYO context in sessionStorage so contact form can pre-fill
                sessionStorage.setItem("byoPayload", JSON.stringify(buildEnquiryPayload()));
                scrollTo("contact");
              }}
              style={{ width: "100%", background: C.blush, color: C.white, border: "none", padding: "12px", borderRadius: 24, fontSize: 14, cursor: "pointer", marginTop: 16 }}
            >
              Get My Custom Quote ✨
            </button>

            {selectedList.length > 0 && (
              <button
                onClick={() => setSelected({})}
                style={{ width: "100%", background: "none", border: `1px solid ${C.sand}`, color: C.slate, padding: "9px", borderRadius: 24, fontSize: 13, cursor: "pointer", marginTop: 8 }}
              >
                Clear Selection
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
