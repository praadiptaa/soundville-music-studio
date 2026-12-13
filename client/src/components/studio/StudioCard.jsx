import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { getImageUrl } from '../../utils/imageUrl'

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount)

/**
 * Kartu Informasi Studio — Minimalist Agency Card
 */
export default function StudioCard({ studio }) {
  const isActive = studio.status === 'aktif'

  return (
    <div className="card p-4 flex flex-col group hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[16/10] bg-dark-700 rounded-xl mb-4 overflow-hidden border border-white/[0.06]">
        {studio.foto ? (
          <img
            src={getImageUrl(studio.foto)}
            alt={studio.nama_studio}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/[0.04] to-transparent">
            <svg className="w-12 h-12 text-zinc-700" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
        )}

        {/* Status pill */}
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider backdrop-blur-md border ${
            isActive
              ? 'bg-dark-900/75 text-primary-400 border-primary-400/30'
              : 'bg-dark-900/75 text-accent-400 border-accent-500/30'
          }`}
        >
          {isActive ? '● Available' : '○ Unavailable'}
        </span>
      </div>

      <div className="flex-1 flex flex-col px-1">
        <h3 className="font-display text-lg font-semibold text-white mb-1 tracking-tight">
          {studio.nama_studio}
        </h3>
        <p className="text-zinc-400 text-sm mb-3 line-clamp-2 leading-relaxed">
          {studio.deskripsi || 'Studio musik profesional dengan fasilitas lengkap.'}
        </p>

        {/* Fasilitas chips */}
        {studio.fasilitas && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {studio.fasilitas.split(',').slice(0, 3).map((f, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-white/[0.03] rounded-full text-[11px] font-mono text-zinc-400 border border-white/[0.07]"
              >
                {f.trim()}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
          <div>
            <p className="font-display font-bold text-lg text-white leading-none">
              {formatRupiah(studio.harga_per_jam)}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mt-1">
              per jam
            </p>
          </div>

          {isActive ? (
            <Link
              to={`/booking/${studio.id_studio}`}
              className="btn-primary text-xs px-5 py-2.5 min-h-[40px] shrink-0"
            >
              Book
              <FaArrowRight className="text-[10px]" />
            </Link>
          ) : (
            <button
              disabled
              className="btn-secondary text-xs px-5 py-2.5 min-h-[40px] opacity-40 cursor-not-allowed shrink-0"
            >
              Penuh
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
