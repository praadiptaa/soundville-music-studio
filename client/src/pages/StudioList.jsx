import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import StudioCard from '../components/studio/StudioCard'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { studioService } from '../services'
import { FaSearch } from 'react-icons/fa'

export default function StudioList() {
  const [studios, setStudios]   = useState([])
  const [filtered, setFiltered] = useState([])
  const [search,   setSearch]   = useState('')
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    studioService.getAll('aktif')
      .then(({ data }) => { setStudios(data.data); setFiltered(data.data) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(studios.filter(s =>
      s.nama_studio.toLowerCase().includes(q) ||
      (s.deskripsi || '').toLowerCase().includes(q) ||
      (s.fasilitas  || '').toLowerCase().includes(q)
    ))
  }, [search, studios])

  return (
    <div className="min-h-screen bg-dark-900 text-zinc-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 safe-bottom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/[0.06]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary-400 mb-2">Studio Rooms</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Pilih Ruangan
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base mt-2">
              Temukan studio yang cocok untuk latihan, rekaman, atau produksi konten.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
            <input
              type="text"
              placeholder="Cari studio atau fasilitas..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-10 rounded-full"
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Memuat studio..." />
        ) : filtered.length === 0 ? (
          <div className="card text-center py-20">
            <p className="font-display text-lg text-white mb-1">Studio tidak ditemukan</p>
            <p className="text-zinc-500 text-sm">Coba ubah kata kunci pencarianmu.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(studio => <StudioCard key={studio.id_studio} studio={studio} />)}
          </div>
        )}
      </div>
    </div>
  )
}
