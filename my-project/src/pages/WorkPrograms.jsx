import "./WorkPrograms.css";
import ActivityList from "../components/common/ActivityList";
import { workPrograms } from "../data/activities";

export default function WorkPrograms() {
  return (
    <div className="work-page min-h-screen bg-black text-white overflow-hidden">

      {/* =====================================================
          1. HERO WORK PROGRAMS
      ====================================================== */}
      <section className="program-dot-pattern work-hero">
        <div
          className="work-hero-content scroll-reveal"
        >
          <div className="work-hero-badge">Program Kerja</div>

          <h1 className="work-hero-title page-hero-title">
            <span className="work-hero-script page-hero-script">Program</span>
            <span>Kerja HMIF</span>
          </h1>

          <p className="work-hero-description">
            Kegiatan HMIF untuk mahasiswa Informatika, dari pendampingan belajar
            dan kunjungan industri hingga aksi sosial.
          </p>

          <a
            href="#program-list"
            className="work-hero-button"
          >
            Pelajari Lebih Lanjut ↓
          </a>
        </div>
      </section>

      {/* =====================================================
          2. MARQUEE
      ====================================================== */}
      <section className="bg-black text-white overflow-hidden border-y border-white/20">
        <div className="work-marquee flex min-w-max whitespace-nowrap py-3">
          {[...Array(20)].map((_, index) => (
            <span
              key={index}
              className="
                program-display
                text-base
                md:text-lg
                mr-10
              "
            >
              Kabinet Astravia
            </span>
          ))}
        </div>
      </section>

      {/* =====================================================
          3. PROGRAM LIST
      ====================================================== */}
      <section
        id="program-list"
        className="
          bg-black
          text-white
          px-4
          md:px-6
          py-14
          md:py-16
          lg:py-20
        "
      >
        <div className="max-w-[1120px] mx-auto">
          {/* Header */}
          <div
            className="
              scroll-reveal
              flex
              flex-col
              items-center
              text-center
            "
          >
            <h2
              className="
                program-display
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
                leading-[0.8]
                italic
                font-normal
              "
            >
              <span className="program-script not-italic">P</span>
              rogram Kerja <span className="italic text-white">HMIF</span>
            </h2>
          </div>
          <ActivityList items={workPrograms} />
        </div>
      </section>
    </div>
  );
}
