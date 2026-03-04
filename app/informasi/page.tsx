'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Berita {
  id: number
  judul: string
  konten: string
  tanggal: string
  gambar?: string
}

export default function Informasi() {
  const [berita, setBerita] = useState<Berita[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBerita()
  }, [])

  async function fetchBerita() {
    try {
      const { data, error } = await supabase
        .from('berita')
        .select('*')
        .order('tanggal', { ascending: false })
      
      if (error) throw error
      setBerita(data || [])
    } catch (error) {
      console.error('Error fetching berita:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <h1 className="section-title text-center">Informasi & Berita</h1>
      
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : berita.length === 0 ? (
        <div className="alert alert-info">
          Belum ada berita tersedia. Silakan hubungi admin untuk menambahkan berita.
        </div>
      ) : (
        <div className="row g-4">
          {berita.map((item) => (
            <div key={item.id} className="col-md-6">
              <div className="card h-100">
                {item.gambar && (
                  <img src={item.gambar} className="card-img-top" alt={item.judul} />
                )}
                <div className="card-body">
                  <h5 className="card-title">{item.judul}</h5>
                  <p className="text-muted small">{new Date(item.tanggal).toLocaleDateString('id-ID')}</p>
                  <p className="card-text">{item.konten}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
