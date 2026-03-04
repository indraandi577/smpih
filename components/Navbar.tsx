'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">SMP IH Kebumen</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" href="/">Beranda</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/profil">Profil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/informasi">Informasi</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/ppdb">PPDB</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/kontak">Kontak</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
