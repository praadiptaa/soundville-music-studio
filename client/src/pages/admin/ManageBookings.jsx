import React, { useState, useEffect } from 'react'
import useAutoRefresh from '../../hooks/useAutoRefresh'
import { useSearchParams } from 'react-router-dom'
import AdminLayout from '../../components/layout/AdminLayout'
import StatusBadge from '../../components/ui/StatusBadge'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import { bookingService, operatorShiftService } from '../../services'
import { sendOperatorWaReminder } from '../../utils/whatsappHelper'
import toast from 'react-hot-toast'
import { FaSearch, FaMoneyBill, FaWhatsapp } from 'react-icons/fa'

const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)

const STATUS_FILTERS = ['all', 'pending', 'confirmed', 'verified', 'rejected', 'cancelled']

function MarkLunasModal({ booking, onConfirm, onCancel, isLoading }) {
  const [metode, setMetode] = useState('qris')

  const handleSubmit = () => {
    onConfirm(booking.id_booking, metode)
  }

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card max-w-md w-full space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Tandai Sebagai Lunas</h2>
        <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1 text-sm">
          <p className="text-white font-semibold">{booking.nama_studio}</p>
          <p className="text-zinc-400 text-xs">{booking.nama_customer} · {String(booking.tanggal).split('T')[0]}</p>
          <p className="text-primary-400 font-bold mt-1">{formatRupiah(booking.total_harga)}</p>
        </div>

        <div>
          <label className="block mb-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
            Metode Pelunasan
          </label>
          <div className="grid grid-cols-2 gap-2">
            {['qris', 'cash'].map(m => (
              <button
                key={m}
                type="button"
                onClick={() => setMetode(m)}
                className={`py-2.5 rounded-xl text-xs font-bold uppercase border-2 transition-all ${
                  metode === m
                    ? 'bg-primary-400 text-black border-black shadow-[3px_3px_0_#000]'
                    : 'bg-white/[0.04] text-zinc-300 border-white/15 hover:border-white/30'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button onClick={onCancel} disabled={isLoading} className="btn-secondary flex-1">
            Batal
          </button>
          <button onClick={handleSubmit} disabled={isLoading} className="btn-success flex-1">
            {isLoading ? 'Memproses...' : 'Konfirmasi Lunas'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ManageBookings() {
  const [searchParams] = useSearchParams()
  const [bookings, setBookings] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState(searchParams.get('filter') || 'all')
  const [search, setSearch] = useState('')
  const [lunasModal, setLunasModal] = useState({ show: false, booking: null })
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [actionModal, setActionModal] = useState({
    show: false,
    booking: null,
    mode: 'cancel',
    catatan_cancel: '',
    tanggal: '',
    jam_mulai: '10:00',
    jam_selesai: '12:00',
  })
  const itemsPerPage = 10

  const load = (silent = false) => {
    if (!silent) setLoading(true)
    bookingService.getAll()
      .then(({ data }) => {
        const rows = data.data || []
        setBookings(rows)
        setFiltered(rows)
      })
      .catch(() => {})
      .finally(() => { if (!silent) setLoading(false) })
  }

  useEffect(() => { load(false) }, [])
  useAutoRefresh(() => load(true), 15000)

  useEffect(() => {
    let data = bookings
    if (filter !== 'all') {
      if (filter === 'verified') {
        data = data.filter(b => b.status_payment === 'verified')
      } else {
        data = data.filter(b => b.status_booking === filter)
      }
    }
    if (search) {
      const q = search.toLowerCase()
      data = data.filter(b =>
        b.nama_customer?.toLowerCase().includes(q) ||
        b.nama_studio?.toLowerCase().includes(q) ||
        b.no_hp?.toLowerCase().includes(q)
      )
    }
    setFiltered(data)
    setCurrentPage(1)
  }, [filter, search, bookings])

  const handleLunasConfirm = async (id, metode) => {
    setIsProcessing(true)
    try {
      await bookingService.updatePaymentStatus(id, 'verified', metode)
      toast.success('Booking ditandai sebagai lunas')
      setLunasModal({ show: false, booking: null })
      load(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menandai booking sebagai lunas')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAdminActionSubmit = async (e) => {
    e.preventDefault()
    if (!actionModal.booking) return
    setIsProcessing(true)
    try {
      if (actionModal.mode === 'cancel') {
        if (!actionModal.catatan_cancel.trim()) {
          toast.error('Alasan cancel wajib diisi untuk customer')
          setIsProcessing(false)
          return
        }
        await bookingService.updateStatus(actionModal.booking.id_booking, 'cancelled', actionModal.catatan_cancel.trim())
        toast.success('Booking berhasil dibatalkan!')
      } else {
        await bookingService.reschedule(actionModal.booking.id_booking, {
          tanggal: actionModal.tanggal,
          jam_mulai: actionModal.jam_mulai,
          jam_selesai: actionModal.jam_selesai,
        })
        toast.success('Jadwal booking berhasil di-reschedule!')
      }
      setActionModal({ show: false, booking: null, mode: 'cancel', catatan_cancel: '', tanggal: '', jam_mulai: '10:00', jam_selesai: '12:00' })
      load(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memproses aksi booking')
    } finally {
      setIsProcessing(false)
    }
  }

  const totalPages = Math.ceil(filtered.length / itemsPerPage)
  const startIdx = (currentPage - 1) * itemsPerPage
  const paginatedData = filtered.slice(startIdx, startIdx + itemsPerPage)

  return (
    <AdminLayout title="Kelola Booking">
      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
          <input
            type="text"
            placeholder="Cari customer / studio / no. HP..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_FILTERS.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-2 min-h-[40px] rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all ${
                filter === s
                  ? 'bg-primary-400 text-black border-black shadow-[3px_3px_0_#000]'
                  : 'bg-[#16161B] text-zinc-400 border-white/15 hover:text-white hover:border-white/30'
              }`}
            >
              {s === 'all' ? 'Semua' : s}
            </button>
          ))}
        </div>
      </div>

      {loading ? <LoadingSpinner /> : (
        <>
          <div className="card overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-center w-12">#</th>
                  <th>Customer</th>
                  <th>Studio & Jadwal</th>
                  <th>Pembayaran</th>
                  <th className="text-center">Status</th>
                  <th className="text-center w-[200px]">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                      Tidak ada data booking.
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((b, index) => {
                    const sisa = (() => {
                      if (b.metode && b.metode.trim()) return 0
                      if (b.status_payment === 'verified') {
                        return b.tipe_pembayaran === 'lunas' ? 0 : Math.max(0, b.total_harga - 20000)
                      }
                      return b.total_harga
                    })()

                    const rawCatatan = String(b.catatan || '')
                    const hasRescheduleReq = rawCatatan.includes('[RESCHEDULED]')
                    const reqMatch = rawCatatan.match(/\[RESCHEDULE_REQ:(\{[^\}]*\})\]/)
                    let reqInfo = null
                    if (reqMatch) {
                      try { reqInfo = JSON.parse(reqMatch[1]) } catch {}
                    }
                    const rejectReschedNote = rawCatatan.match(/\[RESCHEDULE DITOLAK:\s*([^\]]+)\]/)?.[1]
                    const showNoteRow =
                      (b.status_booking === 'rejected' && b.catatan_admin) ||
                      (b.status_booking === 'cancelled' && b.catatan_cancel) ||
                      Boolean(rejectReschedNote)

                    return (
                      <React.Fragment key={b.id_booking}>
                        <tr className="align-top">
                          <td className="text-center font-mono text-xs text-zinc-500">
                            {startIdx + index + 1}
                          </td>

                          {/* Customer */}
                          <td className="min-w-[160px]">
                            <p className="font-semibold text-white text-sm leading-snug">{b.nama_customer}</p>
                            <p className="text-zinc-400 text-xs font-mono mt-0.5">{b.no_hp || b.email}</p>
                          </td>

                          {/* Studio & Jadwal */}
                          <td className="min-w-[180px]">
                            <p className="font-semibold text-zinc-100 text-sm leading-snug">{b.nama_studio}</p>
                            <p className="text-zinc-400 font-mono text-xs mt-1 whitespace-nowrap">
                              {b.tanggal?.split('T')[0] || b.tanggal} · {b.jam_mulai?.substring(0, 5)}–{b.jam_selesai?.substring(0, 5)}
                            </p>
                          </td>

                          {/* Pembayaran */}
                          <td className="min-w-[160px]">
                            <div className="flex flex-col items-start gap-1.5">
                              {sisa === 0 ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                                  Rp 0 (Lunas)
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-primary-400/15 text-primary-300 border border-primary-400/30">
                                  Sisa {formatRupiah(sisa)}
                                </span>
                              )}
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {b.status_payment ? <StatusBadge status={b.status_payment} /> : <span className="text-zinc-600 text-xs">–</span>}
                                {b.metode && b.metode.trim() && (
                                  <span className="px-2 py-0.5 bg-white/[0.06] text-zinc-200 text-[10px] font-mono font-bold rounded border border-white/15 uppercase">
                                    {b.metode}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Status */}
                          <td className="text-center whitespace-nowrap">
                            <StatusBadge status={b.status_booking} />
                          </td>

                          {/* Aksi (rapi & tidak meluber) */}
                          <td className="w-[200px]">
                            <div className="grid grid-cols-2 gap-1.5 w-[184px] mx-auto">
                              {b.status_booking === 'confirmed' && b.status_payment === 'verified' && !(b.metode && b.metode.trim()) && (
                                <button
                                  onClick={() => setLunasModal({ show: true, booking: b })}
                                  className="col-span-2 w-full justify-center text-[11px] py-1.5 px-2.5 font-bold text-black bg-emerald-400 hover:bg-emerald-300 border border-black shadow-[2px_2px_0_#000] rounded-lg transition-colors flex items-center gap-1"
                                >
                                  <FaMoneyBill className="text-[11px]" /> Tandai Lunas
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  operatorShiftService.getWaReminder({
                                    tanggal: b.tanggal,
                                    jam_mulai: b.jam_mulai,
                                    nama_studio: b.nama_studio,
                                    nama_customer: b.nama_customer,
                                  }).then(res => {
                                    if (res.data?.success && res.data.data) {
                                      const op = res.data.data
                                      sendOperatorWaReminder({
                                        phone: op.no_hp,
                                        operatorName: op.nama_operator,
                                        customerName: b.nama_customer,
                                        studioName: b.nama_studio,
                                        date: b.tanggal,
                                        startTime: b.jam_mulai?.substring(0, 5),
                                        endTime: b.jam_selesai?.substring(0, 5),
                                        paymentStatus: b.status_payment,
                                        paymentType: b.tipe_pembayaran || (b.metode ? 'lunas' : 'dp'),
                                      })
                                    }
                                  }).catch(() => toast.error('Gagal mengambil info operator piket.'))
                                }}
                                title="Kirim pesan WA ke Operator piket"
                                className="justify-center px-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white border border-black shadow-[2px_2px_0_#000] rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors"
                              >
                                <FaWhatsapp className="text-xs" /> WA
                              </button>

                              {['pending', 'confirmed'].includes(b.status_booking) ? (
                                <button
                                  onClick={() => setActionModal({
                                    show: true,
                                    booking: b,
                                    mode: 'cancel',
                                    catatan_cancel: '',
                                    tanggal: String(b.tanggal).split('T')[0],
                                    jam_mulai: b.jam_mulai?.substring(0, 5) || '10:00',
                                    jam_selesai: b.jam_selesai?.substring(0, 5) || '12:00',
                                  })}
                                  className="justify-center px-2 py-1.5 bg-[#C9332B] hover:bg-[#DC433B] text-white border border-black shadow-[2px_2px_0_#000] rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap"
                                >
                                  Ubah / Batal
                                </button>
                              ) : (
                                <span className="flex items-center justify-center text-[10px] font-mono text-zinc-500">
                                  –
                                </span>
                              )}

                              {hasRescheduleReq && (
                                <div className="col-span-2 mt-1 pt-1.5 border-t border-white/10 grid grid-cols-2 gap-1.5">
                                  {reqInfo && (
                                    <div className="col-span-2 px-2 py-1 rounded-lg bg-primary-400/15 border border-primary-400/40 text-[10px] text-primary-300 font-mono leading-tight text-center">
                                      Minta: <strong className="text-white">{reqInfo.tanggal}</strong>
                                      <br />
                                      {reqInfo.jam_mulai}–{reqInfo.jam_selesai}
                                    </div>
                                  )}
                                  <button
                                    onClick={async () => {
                                      try {
                                        await bookingService.rescheduleDecision(b.id_booking, 'approve')
                                        toast.success('Reschedule disetujui!')
                                        load(false)
                                      } catch (err) {
                                        toast.error(err.response?.data?.message || 'Gagal menyetujui reschedule')
                                      }
                                    }}
                                    className="justify-center px-2 py-1 bg-primary-400 hover:bg-primary-300 text-black border border-black shadow-[2px_2px_0_#000] rounded-lg text-[11px] font-bold transition-colors"
                                  >
                                    ✓ Setujui
                                  </button>
                                  <button
                                    onClick={async () => {
                                      const note = window.prompt('Masukkan note alasan penolakan reschedule:')
                                      if (!note || !note.trim()) return
                                      try {
                                        await bookingService.rescheduleDecision(b.id_booking, 'reject', note.trim())
                                        toast.success('Reschedule ditolak dengan note.')
                                        load(false)
                                      } catch (err) {
                                        toast.error(err.response?.data?.message || 'Gagal menolak reschedule')
                                      }
                                    }}
                                    className="justify-center px-2 py-1 bg-zinc-700 hover:bg-zinc-600 text-white border border-black shadow-[2px_2px_0_#000] rounded-lg text-[11px] font-bold transition-colors"
                                  >
                                    ✕ Tolak
                                  </button>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>

                        {showNoteRow && (
                          <tr className="bg-white/[0.02]">
                            <td colSpan={6} className="px-4 py-2.5 text-xs space-y-1">
                              {b.status_booking === 'rejected' && b.catatan_admin && (
                                <div>
                                  <span className="text-red-400 font-semibold">Alasan Penolakan: </span>
                                  <span className="text-zinc-300">{b.catatan_admin}</span>
                                </div>
                              )}
                              {b.status_booking === 'cancelled' && b.catatan_cancel && (
                                <div>
                                  <span className="text-primary-400 font-semibold">Alasan Pembatalan: </span>
                                  <span className="text-zinc-300">{b.catatan_cancel}</span>
                                </div>
                              )}
                              {rejectReschedNote && (
                                <div>
                                  <span className="text-orange-400 font-semibold">Reschedule Ditolak: </span>
                                  <span className="text-zinc-300">{rejectReschedNote}</span>
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filtered.length > 0 && totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-5 px-1">
              <span className="text-xs font-mono text-zinc-400">
                Menampilkan {startIdx + 1}–{Math.min(startIdx + itemsPerPage, filtered.length)} dari {filtered.length} data
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 bg-[#16161B] border border-white/15 text-zinc-300 rounded-lg text-xs font-medium hover:border-primary-400 disabled:opacity-40"
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold border transition-colors ${
                      currentPage === page
                        ? 'bg-primary-400 text-black border-black'
                        : 'bg-[#16161B] text-zinc-400 border-white/15 hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 bg-[#16161B] border border-white/15 text-zinc-300 rounded-lg text-xs font-medium hover:border-primary-400 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Lunas Modal */}
      {lunasModal.show && lunasModal.booking && (
        <MarkLunasModal
          booking={lunasModal.booking}
          onConfirm={handleLunasConfirm}
          onCancel={() => setLunasModal({ show: false, booking: null })}
          isLoading={isProcessing}
        />
      )}

      {/* Modal Cancel / Reschedule Admin */}
      {actionModal.show && actionModal.booking && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display font-bold text-lg text-white">
                Kelola Jadwal #{actionModal.booking.id_booking}
              </h3>
              <button
                onClick={() => setActionModal({ ...actionModal, show: false })}
                className="text-zinc-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 bg-[#101015] p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setActionModal({ ...actionModal, mode: 'cancel' })}
                className={`py-2 rounded-lg text-xs font-bold transition-colors ${
                  actionModal.mode === 'cancel' ? 'bg-[#C9332B] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Cancel Booking
              </button>
              <button
                type="button"
                onClick={() => setActionModal({ ...actionModal, mode: 'reschedule' })}
                className={`py-2 rounded-lg text-xs font-bold transition-colors ${
                  actionModal.mode === 'reschedule' ? 'bg-primary-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Reschedule Jadwal
              </button>
            </div>

            <form onSubmit={handleAdminActionSubmit} className="space-y-4">
              {actionModal.mode === 'cancel' ? (
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Alasan Cancel untuk Customer *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Contoh: Studio sedang maintenance, silakan reschedule atau refund..."
                    value={actionModal.catatan_cancel}
                    onChange={e => setActionModal({ ...actionModal, catatan_cancel: e.target.value })}
                    className="input-field"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Tanggal Baru *</label>
                    <input
                      type="date"
                      required
                      value={actionModal.tanggal}
                      onChange={e => setActionModal({ ...actionModal, tanggal: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Jam Mulai *</label>
                      <input
                        type="time"
                        required
                        value={actionModal.jam_mulai}
                        onChange={e => setActionModal({ ...actionModal, jam_mulai: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Jam Selesai *</label>
                      <input
                        type="time"
                        required
                        value={actionModal.jam_selesai}
                        onChange={e => setActionModal({ ...actionModal, jam_selesai: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActionModal({ ...actionModal, show: false })}
                  className="btn-secondary"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className={actionModal.mode === 'cancel' ? 'btn-danger' : 'btn-primary'}
                >
                  {isProcessing
                    ? 'Memproses...'
                    : actionModal.mode === 'cancel'
                    ? 'Konfirmasi Cancel'
                    : 'Simpan Reschedule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
