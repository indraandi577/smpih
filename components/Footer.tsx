export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>SMP Integral Hidayatullah</h5>
            <p>Kebumen, Jawa Tengah</p>
          </div>
          <div className="col-md-4">
            <h5>Kontak</h5>
            <p>Email: info@smpih-kebumen.sch.id<br/>
            Telp: (0287) xxx-xxxx</p>
          </div>
          <div className="col-md-4">
            <h5>Media Sosial</h5>
            <p>Facebook | Instagram | YouTube</p>
          </div>
        </div>
        <hr className="bg-white"/>
        <p className="text-center mb-0">&copy; 2024 SMP Integral Hidayatullah Kebumen</p>
      </div>
    </footer>
  )
}
