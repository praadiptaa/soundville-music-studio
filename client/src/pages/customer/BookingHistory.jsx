import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import StatusBadge from '../../components/ui/StatusBadge'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import { bookingService } from '../../services'
import toast from 'react-hot-toast'
import { FaCalendarAlt, FaClock, FaBuilding, FaArrowRight, FaInfoCircle, FaTimes } from 'react-icons/fa'

const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

// Modal untuk reschedule atau cancel booking dengan catatan
function CancelModal({ booking, onConfirm, onRescheduleDone, onCancel, isLoading }) {
  const [mode, setMode] = useState('reschedule') // 'reschedule' | 'cancel'
  const [catatan, setCatatan] = useState('')
  const [tanggal, setTanggal] = useState(booking?.tanggal ? String(booking.tanggal).split('T')[0] : '')
  const [jamMulai, setJamMulai] = useState(booking?.jam_mulai?.substring(0, 5) || '10:00')
  const [jamSelesai, setJamSelesai] = useState(booking?.jam_selesai?.substring(0, 5) || '12:00')
  const [rescheduling, setRescheduling] = useState(false)

  const handleSubmit = async () => {
    if (mode === 'reschedule') {
      if (!tanggal || !jamMulai || !jamSelesai) {
        toast.error('Tanggal dan jam baru wajib diisi')
        return
      }
      setRescheduling(true)
      try {
        const res = await bookingService.reschedule(booking.id_booking, {
          tanggal,
          jam_mulai: jamMulai,
          jam_selesai: jamSelesai,
        })
        if (res?.data?.success) {
          toast.success('Jadwal berhasil di-reschedule!')
          setRescheduling(false)
          onRescheduleDone?.()
          return
        }
        toast.error(res?.data?.message || 'Gagal reschedule jadwal')
      } catch (err) {
        toast.error(err.response?.data?.message || 'Gagal reschedule jadwal')
      } finally {
        setRescheduling(false)
      }
      return
    }

    if (!catatan.trim()) {
      toast.error('Catatan pembatalan harus diisi jika tidak ingin reschedule')
      return
    }
    onConfirm(booking.id_booking, catatan)
    setCatatan('')
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card max-w-md w-full p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Reschedule / Batalkan Booking</h2>
          <p className="text-zinc-400 text-sm mt-1">
            <strong>{booking.nama_studio}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-[#101015] p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setMode('reschedule')}
            className={`py-2 rounded-lg text-xs font-bold transition-colors ${
              mode === 'reschedule' ? 'bg-primary-400 text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Reschedule Jadwal
          </button>
          <button
            type="button"
            onClick={() => setMode('cancel')}
            className={`py-2 rounded-lg text-xs font-bold transition-colors ${
              mode === 'cancel' ? 'bg-[#C9332B] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Cancel Booking
          </button>
        </div>

        {mode === 'reschedule' ? (
          <div className="space-y-3">
            <div>
              <label className="block mb-1 text-xs font-medium text-zinc-300">Tanggal Baru *</label>
              <input
                type="date"
                value={tanggal}
                onChange={e => setTanggal(e.target.value)}
                className="input-field"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-xs font-medium text-zinc-300">Jam Mulai *</label>
                <input
                  type="time"
                  value={jamMulai}
                  onChange={e => setJamMulai(e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-medium text-zinc-300">Jam Selesai *</label>
                <input
                  type="time"
                  value={jamSelesai}
                  onChange={e => setJamSelesai(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block mb-2 text-xs font-medium text-zinc-300">
              Alasan Pembatalan (Jika tidak ingin reschedule) *
            </label>
            <textarea
              value={catatan}
              onChange={e => setCatatan(e.target.value)}
              placeholder="Jelaskan alasan Anda membatalkan booking..."
              className="input-field resize-none"
              rows="4"
            />
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button
            onClick={onCancel}
            disabled={isLoading || rescheduling}
            className="btn-secondary flex-1"
          >
            Tutup
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading || rescheduling}
            className={`flex-1 ${mode === 'reschedule' ? 'btn-primary' : 'btn-danger'}`}
          >
            {rescheduling
              ? 'Menyimpan...'
              : isLoading
              ? 'Membatalkan...'
              : mode === 'reschedule'
              ? 'Simpan Reschedule'
              : 'Batalkan Booking'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function BookingHistory() {
  const [bookings, setBookings] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [cancelModal, setCancelModal] = useState({ show: false, booking: null })
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    loadBookings()
  }, [])

  const loadBookings = () => {
    setLoading(true)
    bookingService.getMy()
      .then(({ data }) => setBookings(data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const handleCancelClick = (booking) => {
    // Hanya pending/confirmed yang bisa di-cancel
    if (!['pending', 'confirmed'].includes(booking.status_booking)) {
      toast.error(`Booking dengan status ${booking.status_booking} tidak bisa dibatalkan`)
      return
    }
    setCancelModal({ show: true, booking })
  }

  const handleCancelConfirm = async (id, catatan) => {
    setIsProcessing(true)
    try {
      await bookingService.cancel(id, catatan)
      toast.success('Booking berhasil dibatalkan')
      setCancelModal({ show: false, booking: null })
      loadBookings()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal membatalkan booking')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-white mb-6">Riwayat Booking</h1>

        {loading ? <LoadingSpinner text="Memuat booking..." /> : bookings.length === 0 ? (
          <div className="text-center py-20">
            <FaCalendarAlt className="text-5xl text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 mb-4">Belum ada booking.</p>
            <Link to="/studios" className="btn-primary">Booking Sekarang</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map(b => (
              <div key={b.id_booking} className="card">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Studio icon */}
                  <div className="w-12 h-12 bg-primary-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaBuilding className="text-primary-400 text-lg" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <p className="font-semibold text-white">{b.nama_studio}</p>
                      <StatusBadge status={b.status_booking} />
                    </div>
                    {String(b.catatan || '').includes('[RESCHEDULED]') && (
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-primary-400 text-black font-mono text-[10px] font-bold uppercase">
                          Reschedule Diajukan
                        </span>
                        <button
                          onClick={async () => {
                            try {
                              await bookingService.rescheduleDecision(b.id_booking, 'approve')
                              toast.success('Reschedule disetujui!')
                              load()
                            } catch (err) {
                              toast.error(err.response?.data?.message || 'Gagal menyetujui reschedule')
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-400 text-black text-xs font-bold hover:bg-emerald-300"
                        >
                          Setujui Reschedule
                        </button>
                        <button
                          onClick={async () => {
                            const note = window.prompt('Masukkan note alasan penolakan reschedule:')
                            if (!note || !note.trim()) return
                            try {
                              await bookingService.rescheduleDecision(b.id_booking, 'reject', note.trim())
                              toast.success('Reschedule ditolak dengan note.')
                              load()
                            } catch (err) {
                              toast.error(err.response?.data?.message || 'Gagal menolak reschedule')
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#C9332B] text-white text-xs font-bold hover:bg-[#DC433B]"
                        >
                          Tolak Reschedule
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="text-xs" />
                        {b.tanggal?.split('T')[0] || b.tanggal}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock className="text-xs" />
                        {b.jam_mulai?.substring(0,5)} – {b.jam_selesai?.substring(0,5)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary-400 font-semibold">{formatRupiah(b.total_harga)}</span>
                      <div className="flex items-center gap-2 text-xs">
                        {b.status_payment && (
                          <span className="text-gray-500">Bayar: <StatusBadge status={b.status_payment} /></span>
                        )}
                      </div>
                    </div>

                    {/* Reschedule rejection note */}
                    {String(b.catatan || '').includes('[RESCHEDULE DITOLAK:') && (
                      <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <div className="flex gap-2 items-start">
                          <FaInfoCircle className="text-red-500 text-sm flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-red-400 mb-1">Reschedule Ditolak</p>
                            <p className="text-sm text-red-300">
                              {String(b.catatan).match(/\[RESCHEDULE DITOLAK:\s*([^\]]+)\]/)?.[1] || b.catatan_admin || 'Pengajuan reschedule ditolak.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Rejection note */}
                    {b.status_booking === 'rejected' && b.catatan_admin && (
                      <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <div className="flex gap-2 items-start">
                          <FaInfoCircle className="text-red-500 text-sm flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-red-400 mb-1">Alasan Penolakan Booking</p>
                            <p className="text-sm text-red-300">{b.catatan_admin}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Payment rejection note */}
                    {b.status_payment === 'rejected' && b.catatan_payment && (
                      <div className="mt-3 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <div className="flex gap-2 items-start">
                          <FaInfoCircle className="text-orange-500 text-sm flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-orange-400 mb-1">Alasan Penolakan Pembayaran</p>
                            <p className="text-sm text-orange-300">{b.catatan_payment}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Cancel note */}
                    {b.status_booking === 'cancelled' && b.catatan_cancel && (
                      <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <div className="flex gap-2 items-start">
                          <FaInfoCircle className="text-yellow-500 text-sm flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-yellow-400 mb-1">Alasan Pembatalan</p>
                            <p className="text-sm text-yellow-300">{b.catatan_cancel}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action */}
                  <div className="flex gap-2 flex-wrap">
                    {b.status_booking === 'pending' && (!b.bukti_transfer || b.status_payment === 'rejected') && (
                      <Link to={`/payment/${b.id_booking}`} className="btn-primary text-sm flex items-center gap-1 whitespace-nowrap">
                        Upload Bukti <FaArrowRight className="text-xs" />
                      </Link>
                    )}
                    {b.status_booking === 'confirmed' && b.tipe_pembayaran === 'dp' && !b.metode && (
                      <Link to={`/payment/${b.id_booking}`} className="btn-primary text-sm flex items-center gap-1 bg-green-600 hover:bg-green-700 whitespace-nowrap">
                        Pelunasan <FaArrowRight className="text-xs" />
                      </Link>
                    )}
                    {!['cancelled', 'rejected'].includes(b.status_booking) && (
                      <button
                        onClick={() => handleCancelClick(b)}
                        className="btn-danger text-sm flex items-center gap-1 whitespace-nowrap"
                      >
                        <FaTimes /> Reschedule / Batalkan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cancel Modal */}
        {cancelModal.show && cancelModal.booking && (
          <CancelModal
            booking={cancelModal.booking}
            onConfirm={handleCancelConfirm}
            onRescheduleDone={() => { setCancelModal({ show: false, booking: null }); load() }}
            onCancel={() => setCancelModal({ show: false, booking: null })}
            isLoading={isProcessing}
          />
        )}
      </div>
    </div>
  )
}
