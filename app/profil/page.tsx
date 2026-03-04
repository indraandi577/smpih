export default function Profil() {
  return (
    <div className="container py-5">
      <h1 className="section-title text-center">Profil Sekolah</h1>
      
      <section className="mb-5">
        <h3>Visi</h3>
        <p className="lead">Terwujudnya generasi Qurani yang cerdas, mandiri, dan berakhlak mulia</p>
      </section>

      <section className="mb-5">
        <h3>Misi</h3>
        <ul>
          <li>Menyelenggarakan pendidikan berbasis Al-Quran dan As-Sunnah</li>
          <li>Mengembangkan potensi akademik dan non-akademik siswa</li>
          <li>Membentuk karakter Islami dalam kehidupan sehari-hari</li>
          <li>Menciptakan lingkungan belajar yang kondusif dan Islami</li>
        </ul>
      </section>

      <section className="mb-5">
        <h3>Sejarah</h3>
        <p>SMP Integral Hidayatullah Kebumen didirikan dengan tujuan memberikan pendidikan Islam yang berkualitas. Sekolah ini menggabungkan kurikulum nasional dengan kurikulum khas pesantren.</p>
      </section>

      <section className="mb-5">
        <h3>Fasilitas</h3>
        <div className="row g-3">
          <div className="col-md-6">
            <ul>
              <li>Ruang kelas ber-AC</li>
              <li>Laboratorium Komputer</li>
              <li>Laboratorium IPA</li>
              <li>Perpustakaan</li>
            </ul>
          </div>
          <div className="col-md-6">
            <ul>
              <li>Masjid</li>
              <li>Lapangan Olahraga</li>
              <li>Asrama Putra & Putri</li>
              <li>Kantin</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
