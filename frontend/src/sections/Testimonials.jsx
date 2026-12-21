import { useState } from "react";
import { C, SERVICES } from "../data/constants";
import { useApi, postTestimonial } from "../hooks/useApi";

export default function Testimonials() {
  const { data, loading } = useApi("/testimonials");
  const testimonialList = data?.data || [];

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", event: "", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErr(null);
    try {
      await postTestimonial(form);
      setDone(true);
      setForm({ name: "", event: "", text: "" });
      setTimeout(() => { setDone(false); setShowForm(false); }, 4000);
    } catch (e) {
      setErr(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="testimonials" style={{ padding: "100px 40px", background: C.linen }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <div className="fade" style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>Kind Words</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark }}>What Our Clients Say</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "20px auto 16px" }} />
        </div>

        {loading ? (
          <p style={{ textAlign: "center", color: C.slate, fontStyle: "italic" }}>Loading reviews…</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, marginBottom: 48 }}>
            {testimonialList.map((t, i) => (
              <div key={i} className="fade lift" style={{ background: C.white, borderRadius: 16, padding: "28px 26px" }}>
                <div style={{ color: C.blush, fontSize: 18, marginBottom: 12 }}>★★★★★</div>
                <p style={{ color: C.mid, lineHeight: 1.8, fontSize: 15, fontStyle: "italic", marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: C.blush, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontWeight: 600 }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: C.dark }}>{t.name}</p>
                    <p style={{ color: C.slate, fontSize: 12 }}>{t.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Leave a review */}
        <div className="fade" style={{ textAlign: "center", marginBottom: showForm ? 32 : 0 }}>
          {!showForm && (
            <button onClick={() => setShowForm(true)} style={{ background: "none", border: `1px solid ${C.blush}`, color: C.blush, padding: "11px 28px", borderRadius: 24, fontSize: 14, cursor: "pointer" }}>
              Leave a Review ✍️
            </button>
          )}
        </div>

        {showForm && (
          <div style={{ maxWidth: 540, margin: "0 auto", background: C.white, borderRadius: 18, padding: "32px 30px", boxShadow: "0 4px 20px rgba(44,40,38,0.1)" }}>
            {done ? (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🌸</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: C.dark, marginBottom: 8 }}>Thank you!</h3>
                <p style={{ color: C.mid }}>Your review will appear after approval.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: C.dark, marginBottom: 4 }}>Share Your Experience</h3>

                <div>
                  <label style={{ color: C.slate, fontSize: 11, letterSpacing: 1, display: "block", marginBottom: 6, textTransform: "uppercase" }}>Your Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.linen}`, borderRadius: 8, fontSize: 14, color: C.dark, background: C.cream }} />
                </div>

                <div>
                  <label style={{ color: C.slate, fontSize: 11, letterSpacing: 1, display: "block", marginBottom: 6, textTransform: "uppercase" }}>Event Type *</label>
                  <select required value={form.event} onChange={e => setForm({ ...form, event: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.linen}`, borderRadius: 8, fontSize: 14, color: C.dark, background: C.cream }}>
                    <option value="">Select…</option>
                    {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ color: C.slate, fontSize: 11, letterSpacing: 1, display: "block", marginBottom: 6, textTransform: "uppercase" }}>Your Review *</label>
                  <textarea required rows={4} value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} placeholder="Tell us about your experience…" style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.linen}`, borderRadius: 8, fontSize: 14, color: C.dark, background: C.cream, resize: "vertical" }} />
                </div>

                {err && <p style={{ color: "#b00020", fontSize: 13 }}>{err}</p>}

                <div style={{ display: "flex", gap: 10 }}>
                  <button type="button" onClick={() => setShowForm(false)} style={{ flex: 1, background: "none", border: `1px solid ${C.linen}`, color: C.slate, padding: "11px", borderRadius: 24, fontSize: 14, cursor: "pointer" }}>Cancel</button>
                  <button type="submit" disabled={submitting} style={{ flex: 1, background: C.blush, color: C.white, border: "none", padding: "11px", borderRadius: 24, fontSize: 14, cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.7 : 1 }}>
                    {submitting ? "Sending…" : "Submit Review"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
