export default function Kontak() {
  return (
    <div className="container py-5">
      <h1 className="section-title text-center">Hubungi Kami</h1>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Informasi Kontak</h5>
              
              <div className="mb-3">
                <h6>Alamat</h6>
                <p>Jl. [Alamat Lengkap]<br/>
                Kebumen, Jawa Tengah<br/>
                Indonesia</p>
              </div>

              <div className="mb-3">
                <h6>Telepon</h6>
                <p>(0287) xxx-xxxx</p>
              </div>

              <div className="mb-3">
                <h6>Email</h6>
                <p>info@smpih-kebumen.sch.id</p>
              </div>

              <div className="mb-3">
                <h6>Media Sosial</h6>
                <p>
                  Facebook: SMP IH Kebumen<br/>
                  Instagram: @smpih_kebumen<br/>
                  YouTube: SMP Integral Hidayatullah Kebumen
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Lokasi</h5>
              <div className="ratio ratio-16x9">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d109.65!3d-7.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7adb0b0b0b0b0b%3A0x0!2sKebumen!5e0!3m2!1sid!2sid!4v1234567890"
                  style={{border: 0}}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
