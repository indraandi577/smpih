'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function PPDB() {
  const [formData, setFormData] = useState({
    nama_lengkap: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    jenis_kelamin: '',
    alamat: '',
    nama_ayah: '',
    nama_ibu: '',
    no_telp: '',
    email: '',
    asal_sekolah: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { error } = await supabase
        .from('pendaftaran')
        .insert([formData])

      if (error) throw error

      setMessage('Pendaftaran berhasil! Kami akan menghubungi Anda segera.')
      setFormData({
        nama_lengkap: '',
        tempat_lahir: '',
        tanggal_lahir: '',
        jenis_kelamin: '',
        alamat: '',
        nama_ayah: '',
        nama_ibu: '',
        no_telp: '',
        email: '',
        asal_sekolah: ''
      })
    } catch (error) {
      setMessage('Terjadi kesalahan. Silakan coba lagi.')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <h1 className="section-title text-center">Penerimaan Peserta Didik Baru</h1>
      
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Formulir Pendaftaran</h5>
              
              {message && (
                <div className={`alert ${message.includes('berhasil') ? 'alert-success' : 'alert-danger'}`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nama Lengkap</label>
                  <input type="text" className="form-control" name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} required />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Tempat Lahir</label>
                    <input type="text" className="form-control" name="tempat_lahir" value={formData.tempat_lahir} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Tanggal Lahir</label>
                    <input type="date" className="form-control" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Jenis Kelamin</label>
                  <select className="form-select" name="jenis_kelamin" value={formData.jenis_kelamin} onChange={handleChange} required>
                    <option value="">Pilih...</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Alamat</label>
                  <textarea className="form-control" name="alamat" value={formData.alamat} onChange={handleChange} rows={3} required></textarea>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Nama Ayah</label>
                    <input type="text" className="form-control" name="nama_ayah" value={formData.nama_ayah} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Nama Ibu</label>
                    <input type="text" className="form-control" name="nama_ibu" value={formData.nama_ibu} onChange={handleChange} required />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">No. Telepon</label>
                    <input type="tel" className="form-control" name="no_telp" value={formData.no_telp} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Asal Sekolah (SD)</label>
                  <input type="text" className="form-control" name="asal_sekolah" value={formData.asal_sekolah} onChange={handleChange} required />
                </div>

                <button type="submit" className="btn btn-success w-100" disabled={loading}>
                  {loading ? 'Mengirim...' : 'Daftar Sekarang'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
