import { useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuth } from '../../context/AuthContext'
import { bookingService } from '../../services'
import toast from 'react-hot-toast'
import {
  FaBars, FaSearch, FaTachometerAlt, FaCalendarCheck,
  FaMoneyBillWave, FaStar, FaBuilding, FaTools, FaClock, FaUsers, FaChartBar,
  FaBell, FaWhatsapp
} from 'react-icons/fa'

const COMMAND_ITEMS = [
  { label: 'Dashboard Overview', path: '/admin', icon: <FaTachometerAlt />, group: 'Overview' },
  { label: 'Kelola Booking',     path: '/admin/bookings', icon: <FaCalendarCheck />, group: 'Operations' },
  { label: 'Verifikasi Pembayaran', path: '/admin/payments', icon: <FaMoneyBillWave />, group: 'Operations' },
  { label: 'Event Request',      path: '/admin/events', icon: <FaStar />, group: 'Operations' },
  { label: 'Shift Operator',     path: '/admin/shifts', icon: <FaClock />, group: 'Operations' },
  { label: 'Kelola Studio',      path: '/admin/studios', icon: <FaBuilding />, group: 'Catalog' },
  { label: 'Paket Event',        path: '/admin/event-packages', icon: <FaStar />, group: 'Catalog' },
  { label: 'Alat Event',         path: '/admin/event-equipment', icon: <FaTools />, group: 'Catalog' },
  { label: 'Kelola Pengguna',    path: '/admin/users', icon: <FaUsers />, group: 'Workspace' },
  { label: 'Laporan & Export',   path: '/admin/reports', icon: <FaChartBar />, group: 'Workspace', adminOnly: true },
]

function GlobalCommandPalette({ isOpen, onClose, role }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const items = COMMAND_ITEMS
    .filter(item => !item.adminOnly || role === 'admin')
    .filter(item => item.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (!isOpen) setQuery('')
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60] flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-dark-800/95 backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
          <FaSearch className="text-zinc-500 text-sm shrink-0" />
          <input
            type="text"
            placeholder="Ketik nama halaman atau fitur..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.1] font-mono text-[10px] text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">Tidak ada hasil untuk “{query}”.</p>
          ) : (
            items.map(item => (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); onClose() }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-zinc-200 hover:bg-primary-400 hover:text-dark-900 transition-colors group"
              >
                <span className="flex items-center gap-3 font-medium">
                  <span className="text-zinc-400 group-hover:text-dark-900 text-xs">{item.icon}</span>
                  {item.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 group-hover:text-dark-900/70">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Layout Utama Admin & Operator — MacBook Linear-style Shell + Mobile Bottom Dock
 */
export default function AdminLayout({ children, title }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifTab, setNotifTab] = useState('pending') // 'pending' | 'history' | 'shift'
  const [notifData, setNotifData] = useState({ pendingCount: 0, recentPending: [], history: [], operators: [], upcomingShifts: [] })
  const [unreadCount, setUnreadCount] = useState(0)
  const seenSigRef = useRef(null)
  const notifRef = useRef(null)
  const audioCtxRef = useRef(null)

  const unlockAudio = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {})
      }
    } catch {
      // Ignore audio errors
    }
  }

  useEffect(() => {
    window.addEventListener('pointerdown', unlockAudio, { once: true })
    window.addEventListener('keydown', unlockAudio, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])

  const playChime = () => {
    try {
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200])
      }
      unlockAudio()
      const ctx = audioCtxRef.current
      if (ctx) {
        const now = ctx.currentTime
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(880, now)
        osc.frequency.setValueAtTime(1174.66, now + 0.14)
        gain.gain.setValueAtTime(0.3, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.45)
      }
    } catch {
      // Ignore audio autoplay restrictions
    }
  }

  useEffect(() => {
    let active = true
    const fetchNotifs = async () => {
      try {
        const { data } = await bookingService.getNotifications()
        if (!active || !data?.data) return

        const history = data.data.history || []
        const sig = history
          .map(b => `${b.id_booking}:${b.status_booking}:${String(b.catatan || '').includes('[RESCHEDULED]') ? 'R' : ''}:${b.created_at || ''}`)
          .join('|')

        if (seenSigRef.current !== null && sig !== seenSigRef.current) {
          const prevSet = new Set(seenSigRef.current.split('|').filter(Boolean))
          const newItems = history.filter(b => {
            const k = `${b.id_booking}:${b.status_booking}:${String(b.catatan || '').includes('[RESCHEDULED]') ? 'R' : ''}:${b.created_at || ''}`
            return !prevSet.has(k)
          })
          if (newItems.length > 0) {
            const hasResched = newItems.some(b => String(b.catatan || '').includes('[RESCHEDULED]'))
            // Sinkronkan tabel admin secara bersamaan saat notifikasi baru masuk
            window.dispatchEvent(new CustomEvent('sv:data-updated'))
            playChime()
            toast.success(
              hasResched
                ? `Customer mengajukan reschedule (${newItems.length})!`
                : `Ada ${newItems.length} booking baru masuk!`,
              { duration: 5000 }
            )
            setUnreadCount(prev => prev + newItems.length)
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification(hasResched ? 'Soundville — Pengajuan Reschedule!' : 'Soundville — Booking Baru Masuk!', {
                body: `${newItems.length} notifikasi baru menunggu dicek.`,
                icon: '/logo.png',
              })
            }
          }
        } else if (seenSigRef.current === null) {
          const lastSeen = Number(localStorage.getItem('sv_notif_seen_ts') || 0)
          const initialUnread = history.filter(b => new Date(b.created_at || 0).getTime() > lastSeen).length
          setUnreadCount(initialUnread > 0 ? initialUnread : (data.data.pendingCount || 0))
        }

        seenSigRef.current = sig
        setNotifData(data.data)
      } catch {
        // Silent fail on background poll
      }
    }

    fetchNotifs()
    const timer = setInterval(fetchNotifs, 5000)
    const onFocus = () => fetchNotifs()
    window.addEventListener('focus', onFocus)
    return () => {
      active = false
      clearInterval(timer)
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const formatNotifDate = (iso) => {
    if (!iso) return '-'
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return String(iso)
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatWaPhone = (raw) => {
    if (!raw) return ''
    let p = String(raw).replace(/\D/g, '')
    if (p.startsWith('0')) p = '62' + p.slice(1)
    return p
  }

  const formatDayAndDate = (rawDate) => {
    if (!rawDate) return '-'
    const datePart = String(rawDate).split('T')[0]
    const d = new Date(`${datePart}T00:00:00`)
    if (Number.isNaN(d.getTime())) return datePart
    return d.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatPaymentLabel = (tipe) => {
    if (!tipe) return 'Belum Upload Bukti'
    if (tipe === 'dp') return 'DP (Down Payment)'
    if (tipe === 'lunas' || tipe === 'full_payment') return 'Lunas'
    return String(tipe).toUpperCase()
  }

  const sendOperatorReminder = (booking, operator) => {
    const hariTanggal = formatDayAndDate(booking.tanggal)
    const jam = `${String(booking.jam_mulai || '').substring(0, 5)} - ${String(booking.jam_selesai || '').substring(0, 5)}`
    const opText = operator?.nama ? ` (Piket: *${operator.nama}*)` : ''
    const total = Number(booking.total_harga || 0)
    const tipe = booking.tipe_pembayaran
    const isDp = tipe === 'dp'
    const isLunas = tipe === 'lunas' || tipe === 'full_payment'
    const dpAmount = 20000
    const sisaKurang = Math.max(total - dpAmount, 0)

    const statusBayarLine = isDp
      ? `• Status Bayar: *DP (Rp ${dpAmount.toLocaleString('id-ID')})*\n• Total Biaya: Rp ${total.toLocaleString('id-ID')}\n• Sisa Kurang: *Rp ${sisaKurang.toLocaleString('id-ID')}*`
      : isLunas
      ? `• Status Bayar: *LUNAS*\n• Total Biaya: Rp ${total.toLocaleString('id-ID')} (Sudah Lunas)`
      : `• Status Bayar: *Belum Upload Bukti*\n• Total Biaya: Rp ${total.toLocaleString('id-ID')}`

    const msg =
      `*INFO BOOKING MASUK - SOUNDVILLE*${opText}\n\n` +
      `• Studio: *${booking.nama_studio}*\n` +
      `• Hari/Tanggal: *${hariTanggal}*\n` +
      `• Jam: ${jam}\n` +
      `• Customer: ${booking.nama_customer} (${booking.no_hp_customer || '-'})\n` +
      `${statusBayarLine}\n\n` +
      `Mohon dicek & dikonfirmasi di panel admin ya!`
    // Tanpa nomor tujuan agar langsung muncul pilihan Grup Kantor di WhatsApp
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  const sendShiftReminder = (shift) => {
    const hariTanggal = formatDayAndDate(shift.tanggal)
    const jam = `${String(shift.jam_mulai || '').substring(0, 5)} - ${String(shift.jam_selesai || '').substring(0, 5)}`
    const msg =
      `*REMINDER SHIFT PIKET - SOUNDVILLE*\n\n` +
      `• Operator Piket: *${shift.nama_operator}*\n` +
      `• Hari/Tanggal: *${hariTanggal}*\n` +
      `• Jam Piket: ${jam}\n` +
      (shift.catatan ? `• Catatan: ${shift.catatan}\n` : '') +
      `\nMohon bersiap dan konfirmasi kehadiran di grup ya. Terima kasih!`
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen(prev => !prev)
      }
      if (e.key === 'Escape') {
        setCmdOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const mobileTabs = [
    { to: '/admin', icon: <FaTachometerAlt />, label: 'Home', end: true },
    { to: '/admin/bookings', icon: <FaCalendarCheck />, label: 'Booking' },
    { to: '/admin/payments', icon: <FaMoneyBillWave />, label: 'Bayar' },
    { to: '/admin/events', icon: <FaStar />, label: 'Event' },
  ]

  return (
    <div className="admin-shell flex min-h-screen bg-dark-900 text-zinc-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Sticky Translucent Command Header */}
        <header className="sticky top-0 z-30 h-16 bg-[#0E0E11]/95 backdrop-blur-md border-b-2 border-white/15 shadow-[0_3px_0_#000] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 safe-top">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center bg-white/[0.05] border border-white/[0.08] text-zinc-200 rounded-xl text-sm shrink-0 active:scale-95 transition-transform"
              aria-label="Buka Menu"
            >
              <FaBars />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-base sm:text-lg tracking-tight text-white truncate">
                  {title || 'Console'}
                </h1>
                <span className="hidden sm:inline-flex comic-sticker bg-primary-400 text-black text-xs -rotate-2 py-0.5 px-2.5">
                  LIVE!
                </span>
              </div>
            </div>
          </div>

          {/* Right Actions: Notification Bell + Global Command Palette */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => {
                  const nextOpen = !notifOpen
                  setNotifOpen(nextOpen)
                  if (nextOpen) {
                    setUnreadCount(0)
                    localStorage.setItem('sv_notif_seen_ts', String(Date.now()))
                  }
                  if ('Notification' in window && Notification.permission === 'default') {
                    Notification.requestPermission().catch(() => {})
                  }
                }}
                aria-label="Notifikasi Booking Masuk"
                className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-[#1E1E24] hover:bg-primary-400 hover:text-black border-2 border-white/20 hover:border-black shadow-[2px_2px_0_#000] text-zinc-200 transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <FaBell className="text-sm" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C9332B] text-white border border-black font-mono text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2.5 w-80 sm:w-96 bg-[#16161B] border-2 border-white/20 rounded-2xl shadow-[6px_6px_0_#000] z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b-2 border-white/10 bg-[#1E1E24] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm text-white">
                        Notifikasi Booking
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={playChime}
                          className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 hover:text-primary-400"
                        >
                          Tes Suara
                        </button>
                        <button
                          onClick={() => { setNotifOpen(false); navigate('/admin/bookings') }}
                          className="font-mono text-[10px] uppercase tracking-wider text-primary-400 hover:underline"
                        >
                          Lihat Semua
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1 bg-[#101015] p-1 rounded-xl border border-white/10">
                      <button
                        onClick={() => setNotifTab('pending')}
                        className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                          notifTab === 'pending' ? 'bg-primary-400 text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Masuk ({notifData.pendingCount})
                      </button>
                      <button
                        onClick={() => setNotifTab('shift')}
                        className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                          notifTab === 'shift' ? 'bg-primary-400 text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Shift ({notifData.upcomingShifts?.length || 0})
                      </button>
                      <button
                        onClick={() => setNotifTab('history')}
                        className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                          notifTab === 'history' ? 'bg-primary-400 text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Riwayat ({notifData.history?.length || 0})
                      </button>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-white/10">
                    {notifTab === 'shift' ? (
                      (notifData.upcomingShifts || []).length === 0 ? (
                        <div className="p-6 text-center text-xs text-zinc-400 space-y-2">
                          <p>Belum ada jadwal operator shift hari ini / mendatang.</p>
                          <button
                            onClick={() => { setNotifOpen(false); navigate('/admin/shifts') }}
                            className="text-primary-400 font-semibold hover:underline"
                          >
                            + Tambah Operator Piket
                          </button>
                        </div>
                      ) : (
                        (notifData.upcomingShifts || []).map((s) => (
                          <div key={`shift-${s.id_shift}`} className="p-3.5 hover:bg-white/[0.03] space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold text-xs text-white">{s.nama_operator}</p>
                                <p className="text-[11px] text-zinc-400">
                                  {s.tanggal} · {String(s.jam_mulai).substring(0, 5)}–{String(s.jam_selesai).substring(0, 5)}
                                </p>
                                {s.catatan && (
                                  <p className="text-[10px] text-zinc-500 mt-0.5">{s.catatan}</p>
                                )}
                              </div>
                              <span className="badge-verified shrink-0">{s.status_shift}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => sendShiftReminder(s)}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-400 text-black font-bold text-[11px] border border-black shadow-[2px_2px_0_#000] hover:bg-emerald-300 transition-colors"
                              >
                                <FaWhatsapp className="text-xs" />
                                Kirim ke Grup WA
                              </button>
                              <button
                                onClick={() => { setNotifOpen(false); navigate('/admin/shifts') }}
                                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-zinc-200 text-[11px] font-medium hover:bg-white/[0.12]"
                              >
                                Kelola
                              </button>
                            </div>
                          </div>
                        ))
                      )
                    ) : (notifTab === 'pending' ? notifData.recentPending : (notifData.history || [])).length === 0 ? (
                      <div className="p-6 text-center text-xs text-zinc-400">
                        {notifTab === 'pending' ? 'Belum ada booking pending saat ini.' : 'Belum ada riwayat notifikasi.'}
                      </div>
                    ) : (
                      (notifTab === 'pending' ? notifData.recentPending : (notifData.history || [])).map((b) => {
                        const bookingDate = String(b.tanggal).split('T')[0]
                        const shiftOp = (notifData.upcomingShifts || []).find(s => s.tanggal === bookingDate)
                        const targetOp = shiftOp
                          ? { nama: shiftOp.nama_operator, no_hp: shiftOp.no_hp }
                          : notifData.operators?.[0]
                        const statusMap = {
                          pending: { cls: 'badge-pending', label: 'Pending' },
                          confirmed: { cls: 'badge-confirmed', label: 'Confirmed' },
                          rejected: { cls: 'badge-rejected', label: 'Ditolak' },
                          cancelled: { cls: 'badge-cancelled', label: 'Batal' },
                        }
                        const isRescheduled = String(b.catatan || '').includes('[RESCHEDULED]')
                        const st = statusMap[b.status_booking] || statusMap.pending
                        return (
                          <div key={`${notifTab}-${b.id_booking}`} className="p-3.5 hover:bg-white/[0.03] space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <p className="font-semibold text-xs text-white">{b.nama_studio}</p>
                                  {isRescheduled && (
                                    <span className="px-1.5 py-0.5 rounded bg-primary-400 text-black font-mono text-[9px] font-bold uppercase border border-black">
                                      Reschedule
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-zinc-400">
                                  {b.nama_customer} · {bookingDate} ({String(b.jam_mulai).substring(0, 5)}–{String(b.jam_selesai).substring(0, 5)})
                                </p>
                                <p className="font-mono text-[10px] text-zinc-500 mt-0.5">
                                  Masuk: {formatNotifDate(b.created_at)}
                                </p>
                              </div>
                              <span className={`${st.cls} shrink-0`}>{st.label}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => sendOperatorReminder(b, targetOp)}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-400 text-black font-bold text-[11px] border border-black shadow-[2px_2px_0_#000] hover:bg-emerald-300 transition-colors"
                              >
                                <FaWhatsapp className="text-xs" />
                                {shiftOp ? `Grup WA (${shiftOp.nama_operator})` : 'Kirim ke Grup WA'}
                              </button>
                              <button
                                onClick={() => { setNotifOpen(false); navigate('/admin/bookings') }}
                                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-zinc-200 text-[11px] font-medium hover:bg-white/[0.12]"
                              >
                                Detail
                              </button>
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setCmdOpen(true)}
              className="flex items-center gap-2.5 h-9 px-3 sm:px-3.5 rounded-xl bg-[#1E1E24] hover:bg-primary-400 hover:text-black border-2 border-white/20 hover:border-black shadow-[2px_2px_0_#000] text-zinc-300 text-xs font-semibold transition-all shrink-0 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <FaSearch className="text-[11px]" />
              <span className="hidden sm:inline">Cari fitur...</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-400">
                ⌘K
              </kbd>
            </button>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Floating Bottom Dock (iOS / Android ergonomics) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-dark-900/85 backdrop-blur-xl border-t border-white/[0.08] safe-bottom">
        <div className="grid grid-cols-5 h-16 px-2">
          {mobileTabs.map(tab => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors ${
                  isActive ? 'text-primary-400' : 'text-zinc-500'
                }`
              }
            >
              <span className="text-base">{tab.icon}</span>
              <span>{tab.label}</span>
            </NavLink>
          ))}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-zinc-500 active:text-white"
          >
            <FaBars className="text-base" />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      <GlobalCommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} role={user?.role} />
    </div>
  )
}
