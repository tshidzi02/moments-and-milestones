import { useState, useEffect } from "react";
import { C, SERVICES } from "../data/constants";
import { postEnquiry } from "../hooks/useApi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", eventType: "", eventDate: "", packageTier: "", message: "" });
  const [customItems, setCustomItems] = useState([]);
  const [estimatedTotal, setEstimatedTotal] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  // Pre-fill from Build Your Own if navigated from there
  useEffect(() => {
    const stored = sessionStorage.getItem("byoPayload");
    if (stored) {
      try {
        const payload = JSON.parse(stored);
        setForm(prev => ({ ...prev, eventType: payload.eventType || prev.eventType }));
        setCustomItems(payload.customItems || []);
        setEstimatedTotal(payload.estimatedTotal || "");
        sessionStorage.removeItem("byoPayload");
      } catch {}
    }
  }, []);

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await postEnquiry({
        ...form,
        customItems,
        estimatedTotal,
        source: "website-contact",
      });
      setSubmitted(true);
      setForm({ name: "", email: "", whatsapp: "", eventType: "", eventDate: "", packageTier: "", message: "" });
      setCustomItems([]);
      setEstimatedTotal("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = { width: "100%", padding: "11px 15px", background: "rgba(255,255,255,0.07)", border: `1px solid rgba(159,172,157,0.25)`, borderRadius: 8, color: C.white, fontSize: 14 };
  const labelStyle = { color: C.sand, fontSize: 11, letterSpacing: 1, display: "block", marginBottom: 6, textTransform: "uppercase" };

  return (
    <section id="contact" style={{ padding: "100px 40px", background: C.dark }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>

        {/* Left — info */}
        <div className="fade">
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>Let's Create Together</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.white, marginBottom: 20 }}>Book Your Event</h2>
          <div style={{ width: 60, height: 1, background: C.blush, marginBottom: 28 }} />
          <p style={{ color: C.sand, lineHeight: 1.8, marginBottom: 36 }}>
            Tell us about your special occasion and we'll get back to you within 24 hours with a personalised quote and event plan crafted just for you.
          </p>

          {[
            { icon: "📞", label: "Call / WhatsApp", val: "+27 000 000 000" },
            { icon: "✉️", label: "Email", val: "hello@momentsandmilestones.co.za" },
            { icon: "📍", label: "Based In", val: "Johannesburg, South Africa" },
            { icon: "🕐", label: "Working Hours", val: "Mon – Sat: 8am – 7pm" },
            { icon: "🎁", label: "Services", val: "Proposals · Birthdays · Valentine's · Anniversaries" },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 18 }}>
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <div>
                <p style={{ color: C.slate, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>{c.label}</p>
                <p style={{ color: C.linen, fontSize: 14 }}>{c.val}</p>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[["Instagram", "https://instagram.com"], ["TikTok", "https://tiktok.com"], ["Facebook", "https://facebook.com"], ["WhatsApp", "https://wa.me/27000000000"]].map(([label, href], i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.1)", color: C.linen, padding: "8px 18px", borderRadius: 20, fontSize: 13, textDecoration: "none", border: `1px solid rgba(159,172,157,0.3)` }}>
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="fade">
          {submitted ? (
            <div style={{ background: "rgba(159,172,157,0.1)", border: `1px solid ${C.sage}`, borderRadius: 16, padding: 40, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✨</div>
              <h3 style={{ color: C.white, fontSize: 26, marginBottom: 12, fontFamily: "'Cormorant Garamond',serif" }}>Thank You!</h3>
              <p style={{ color: C.sand, lineHeight: 1.8 }}>We've received your enquiry and will be in touch within 24 hours with your personalised event plan.</p>
              <button onClick={() => setSubmitted(false)} style={{ marginTop: 24, background: C.blush, color: C.white, border: "none", padding: "11px 28px", borderRadius: 22, cursor: "pointer", fontSize: 14 }}>
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* Name & Email */}
              {[["name", "Full Name", "text", true], ["email", "Email Address", "email", true], ["whatsapp", "WhatsApp Number", "text", false], ["eventDate", "Event Date", "date", false]].map(([field, label, type, req]) => (
                <div key={field}>
                  <label style={labelStyle}>{label}{req ? " *" : ""}</label>
                  <input type={type} required={req} value={form[field]} onChange={set(field)} style={inputStyle} />
                </div>
              ))}

              {/* Event type */}
              <div>
                <label style={labelStyle}>Event Type *</label>
                <select required value={form.eventType} onChange={set("eventType")} style={{ ...inputStyle, background: "#2C2826" }}>
                  <option value="">Select an event type…</option>
                  {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                  <option>Custom / Build Your Own</option>
                </select>
              </div>

              {/* Package tier */}
              <div>
                <label style={labelStyle}>Package Tier (optional)</label>
                <select value={form.packageTier} onChange={set("packageTier")} style={{ ...inputStyle, background: "#2C2826" }}>
                  <option value="">No preference / unsure</option>
                  <option>Bronze</option>
                  <option>Silver</option>
                  <option>Gold</option>
                  <option>Custom / Build Your Own</option>
                </select>
              </div>

              {/* BYO summary if pre-filled */}
              {customItems.length > 0 && (
                <div style={{ background: "rgba(205,172,161,0.12)", border: "1px solid rgba(205,172,161,0.3)", borderRadius: 10, padding: "12px 14px" }}>
                  <p style={{ color: C.sand, fontSize: 12, marginBottom: 8 }}>Custom items from your build ({customItems.length} items · {estimatedTotal}):</p>
                  <ul style={{ listStyle: "none", padding: 0 }}>
                    {customItems.slice(0, 5).map((item, i) => (
                      <li key={i} style={{ color: C.linen, fontSize: 12, lineHeight: 1.8 }}>• {item.name} — {item.price}</li>
                    ))}
                    {customItems.length > 5 && <li style={{ color: C.slate, fontSize: 12 }}>…and {customItems.length - 5} more</li>}
                  </ul>
                </div>
              )}

              {/* Message */}
              <div>
                <label style={labelStyle}>Your Vision / Message</label>
                <textarea rows={4} value={form.message} onChange={set("message")} placeholder="Tell us about your dream event, theme ideas, or any specific requests…" style={{ ...inputStyle, resize: "vertical" }} />
              </div>

              {error && <p style={{ color: "#ff6b6b", fontSize: 13, background: "rgba(255,107,107,0.1)", padding: "10px 14px", borderRadius: 8 }}>{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                style={{ background: C.blush, color: C.white, border: "none", padding: "14px", borderRadius: 26, fontSize: 16, cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.75 : 1, marginTop: 4 }}
              >
                {submitting ? "Sending…" : "Send My Enquiry ✨"}
              </button>
              <p style={{ color: C.slate, fontSize: 12, textAlign: "center" }}>We respond within 24 hours · Based in Johannesburg</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
