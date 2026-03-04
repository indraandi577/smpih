# Website SMP Integral Hidayatullah Kebumen

Website sekolah yang dibangun dengan Next.js, Bootstrap, dan Supabase.

## Fitur

- Landing Page dengan hero section
- Halaman Profil Sekolah
- Halaman Informasi & Berita (terintegrasi dengan Supabase)
- Halaman PPDB dengan formulir pendaftaran
- Halaman Kontak

## Setup

1. Install dependencies:
```bash
npm install
```

2. Setup Supabase:
   - Buat project di [Supabase](https://supabase.com)
   - Buat tabel `berita` dengan kolom:
     - id (int8, primary key, auto-increment)
     - judul (text)
     - konten (text)
     - tanggal (date)
     - gambar (text, nullable)
   
   - Buat tabel `pendaftaran` dengan kolom:
     - id (int8, primary key, auto-increment)
     - nama_lengkap (text)
     - tempat_lahir (text)
     - tanggal_lahir (date)
     - jenis_kelamin (text)
     - alamat (text)
     - nama_ayah (text)
     - nama_ibu (text)
     - no_telp (text)
     - email (text)
     - asal_sekolah (text)
     - created_at (timestamp, default: now())

3. Update file `.env.local` dengan credentials Supabase Anda:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Jalankan development server:
```bash
npm run dev
```

5. Buka [http://localhost:3000](http://localhost:3000)

## SQL untuk Supabase

Jalankan SQL berikut di Supabase SQL Editor:

```sql
-- Tabel Berita
CREATE TABLE berita (
  id BIGSERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  konten TEXT NOT NULL,
  tanggal DATE NOT NULL DEFAULT CURRENT_DATE,
  gambar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabel Pendaftaran
CREATE TABLE pendaftaran (
  id BIGSERIAL PRIMARY KEY,
  nama_lengkap TEXT NOT NULL,
  tempat_lahir TEXT NOT NULL,
  tanggal_lahir DATE NOT NULL,
  jenis_kelamin TEXT NOT NULL,
  alamat TEXT NOT NULL,
  nama_ayah TEXT NOT NULL,
  nama_ibu TEXT NOT NULL,
  no_telp TEXT NOT NULL,
  email TEXT NOT NULL,
  asal_sekolah TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE berita ENABLE ROW LEVEL SECURITY;
ALTER TABLE pendaftaran ENABLE ROW LEVEL SECURITY;

-- Policy untuk berita (public read)
CREATE POLICY "Enable read access for all users" ON berita
  FOR SELECT USING (true);

-- Policy untuk pendaftaran (public insert)
CREATE POLICY "Enable insert for all users" ON pendaftaran
  FOR INSERT WITH CHECK (true);
```

## Struktur Project

```
├── app/
│   ├── layout.tsx          # Layout utama
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles
│   ├── profil/
│   │   └── page.tsx        # Halaman profil
│   ├── informasi/
│   │   └── page.tsx        # Halaman informasi & berita
│   ├── ppdb/
│   │   └── page.tsx        # Halaman PPDB
│   └── kontak/
│       └── page.tsx        # Halaman kontak
├── components/
│   ├── Navbar.tsx          # Komponen navbar
│   └── Footer.tsx          # Komponen footer
├── lib/
│   └── supabase.ts         # Konfigurasi Supabase
└── public/
    └── images/             # Folder untuk gambar
```

## Customisasi

- Update warna di `app/globals.css`
- Ganti logo dan gambar di folder `public/images/`
- Update informasi kontak di `app/kontak/page.tsx`
- Sesuaikan konten profil di `app/profil/page.tsx`
