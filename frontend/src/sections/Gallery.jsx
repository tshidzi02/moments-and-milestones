import { C, IMG_LABELS, imgUrl } from "../data/constants";

const HEIGHTS = [160,200,240,180,220,170,200,240,160,200,180,220,160,240,200,180,160,220,200,240];

export default function Gallery() {
  return (
    <section id="gallery" style={{ padding: "100px 40px", background: C.linen }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        <div className="fade" style={{ textAlign: "center", marginBottom: 50 }}>
          <p style={{ color: C.blush, letterSpacing: 3, textTransform: "uppercase", fontSize: 12, marginBottom: 12 }}>Inspiration</p>
          <h2 style={{ fontSize: 48, fontWeight: 300, color: C.dark }}>The Moodboard</h2>
          <div style={{ width: 60, height: 1, background: C.blush, margin: "20px auto 30px" }} />
          <p style={{ color: C.mid, maxWidth: 540, margin: "0 auto", lineHeight: 1.8 }}>
            The looks we love to create — soft florals, candlelight, balloon walls and little details that make a moment feel like yours.
          </p>
        </div>

        {/* Masonry grid */}
        <div style={{ columns: "280px 4", gap: 14 }}>
          {IMG_LABELS.map((label, i) => (
            <div key={i} className="fade lift" style={{ breakInside: "avoid", marginBottom: 14, borderRadius: 12, overflow: "hidden" }}>
              <img
                src={imgUrl(i, 700)}
                alt={label}
                loading="lazy"
                style={{ display: "block", width: "100%", height: HEIGHTS[i] + 60, objectFit: "cover", background: C.sand }}
              />
            </div>
          ))}
        </div>

        <div className="fade" style={{ textAlign: "center", marginTop: 36 }}>
          <p style={{ color: C.slate, fontSize: 13, fontStyle: "italic" }}>
            Inspiration imagery · tell us your vision and we'll style it for you.
          </p>
        </div>
      </div>
    </section>
  );
}
