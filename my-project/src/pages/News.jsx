import "./News.css";
import ActivityList from "../components/common/ActivityList";
import { newsItems } from "../data/news";

export default function News() {
  const tickerItems = Array(20).fill("Kabinet Astravia");

  return (
    <div className="news-page">

      {/* =========================================================
          1. HERO
      ========================================================= */}

      <section className="news-dot-pattern news-hero">
        <div
          className="
            news-hero-content
            scroll-reveal
          "
        >
          <div className="news-hero-badge">Berita</div>

          <h1 className="news-hero-title page-hero-title page-hero-title--stacked">
            <span className="news-hero-script page-hero-script">Berita & Kabar</span>
            <span>Informatika</span>
          </h1>

          <p className="news-hero-description">
            Pengumuman rekrutmen, apresiasi pengurus, kabar usaha mahasiswa,
            dan informasi kompetisi serta seminar dari mitra HMIF.
          </p>

          <button
            type="button"
            className="news-hero-button"
            onClick={() => {
              document.getElementById("news-list")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Pelajari Lebih Lanjut ↓
          </button>
        </div>
      </section>

      {/* =========================================================
          2. MARQUEE
      ========================================================= */}

      <section className="news-marquee">
        <div className="news-marquee-track">
          {tickerItems.map((item, index) => (
            <span key={index} className="news-marquee-item">
              {item}
            </span>
          ))}

          {tickerItems.map((item, index) => (
            <span key={`duplicate-${index}`} className="news-marquee-item">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* =========================================================
          3. NEWS LIST
      ========================================================= */}

      <section id="news-list" className="news-section">
        <div className="news-container">
          {/* =====================================================
              HEADER
          ===================================================== */}

          <div
            className="
              news-header
              scroll-reveal
            "
          >
            <h2 className="news-section-title">
              <span className="news-section-script">B</span>
              erita
            </h2>
          </div>
          <ActivityList items={newsItems} sortLabel="Urutkan berita" />
        </div>
      </section>
    </div>
  );
}
