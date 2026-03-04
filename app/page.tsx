export default function Home() {
  return (
    <>
      <section className="hero-section text-center">
        <div className="container">
          <h1 className="display-4 fw-bold mb-4">SMP Integral Hidayatullah Kebumen</h1>
          <p className="lead mb-4">Membentuk Generasi Qurani, Cerdas, dan Berakhlak Mulia</p>
          <a href="/ppdb" className="btn btn-light btn-lg">Daftar Sekarang</a>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="section-title text-center">Sambutan Kepala Sekolah</h2>
          <div className="row align-items-center">
            <div className="col-md-4 text-center">
              <img src="/images/kepala-sekolah.jpg" alt="Kepala Sekolah" className="img-fluid rounded-circle mb-3" style={{maxWidth: '250px'}} />
            </div>
            <div className="col-md-8">
              <p>Assalamu'alaikum Warahmatullahi Wabarakatuh,</p>
              <p>Selamat datang di website SMP Integral Hidayatullah Kebumen. Kami berkomitmen untuk memberikan pendidikan berkualitas yang mengintegrasikan ilmu pengetahuan dengan nilai-nilai Islam.</p>
              <p className="fw-bold">- Kepala Sekolah</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center">Program Unggulan</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Tahfidz Quran</h5>
                  <p className="card-text">Program menghafal Al-Quran dengan target minimal 3 juz</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Bahasa Arab & Inggris</h5>
                  <p className="card-text">Pembelajaran intensif bahasa Arab dan Inggris</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Sains & Teknologi</h5>
                  <p className="card-text">Laboratorium lengkap dan pembelajaran berbasis teknologi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
