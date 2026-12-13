import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/layout/AdminLayout'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import { useAuth } from '../../context/AuthContext'
import useAutoRefresh from '../../hooks/useAutoRefresh'
import { reportService } from '../../services'
import {
  FaCalendarCheck, FaMoneyBillWave, FaUsers, FaStar,
  FaClock, FaCheckCircle, FaArrowRight, FaPlus, FaChartBar
} from 'react-icons/fa'

const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)

function MetricCard({ icon, label, value, tag, onClick, accent = false }) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-2xl p-5 border-2 transition-all duration-150 group flex flex-col justify-between min-h-[132px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ${
        accent
          ? 'bg-primary-400 bg-halftone-dark border-black text-black shadow-[5px_5px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#C9332B]'
          : 'bg-[#16161B] border-white/20 text-white shadow-[4px_4px_0_#000] hover:border-primary-400 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#F7CF28]'
      }`}
    >
      <div className="flex items-center justify-between w-full">
        <span
          className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${
            accent
              ? 'bg-dark-900/10 text-dark-900'
              : 'bg-white/[0.04] border border-white/[0.07] text-zinc-300 group-hover:text-primary-400 transition-colors'
          }`}
        >
          {icon}
        </span>
        <FaArrowRight
          className={`text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 ${
            accent ? 'text-dark-900/60' : 'text-zinc-600 group-hover:text-zinc-300'
          }`}
        />
      </div>

      <div className="mt-5">
        <p className={`font-display font-bold tracking-tight ${accent ? 'text-2xl sm:text-3xl text-dark-900' : 'text-2xl sm:text-3xl text-white'}`}>
          {value}
        </p>
        <div className="flex items-center justify-between gap-2 mt-1">
          <p className={`text-xs font-medium ${accent ? 'text-dark-900/75' : 'text-zinc-400'}`}>
            {label}
          </p>
          {tag && (
            <span
              className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                accent
                  ? 'bg-dark-900/10 text-dark-900'
                  : 'bg-white/[0.05] text-zinc-400'
              }`}
            >
              {tag}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [stats,   setStats]   = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback((silent = false) => {
    if (!silent) setLoading(true)
    reportService.getDashboard()
      .then(({ data }) => setStats(data.data))
      .catch(() => {})
      .finally(() => { if (!silent) setLoading(false) })
  }, [])

  useEffect(() => {
    fetchStats(false)
  }, [fetchStats])

  useAutoRefresh(() => fetchStats(true), 15000)

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <LoadingSpinner text="Memuat statistik..." />
      </AdminLayout>
    )
  }

  const ov = stats?.overview || {}
  const maxMonth = Math.max(...(stats?.bookingPerMonth?.map(x => x.total) || [1]), 1)

  const quickActions = [
    { label: 'Kelola Studio',   icon: <FaPlus className="text-[10px]" />,          path: '/admin/studios' },
    { label: 'Cek Booking',     icon: <FaCalendarCheck className="text-[10px]" />, path: '/admin/bookings' },
    { label: 'Verifikasi Bayar',icon: <FaMoneyBillWave className="text-[10px]" />, path: '/admin/payments' },
    ...(user?.role === 'admin'
      ? [{ label: 'Export Laporan', icon: <FaChartBar className="text-[10px]" />, path: '/admin/reports' }]
      : []),
  ]

  return (
    <AdminLayout title="Dashboard">
      {/* Greeting & Quick Action Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-1.5">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Halo, {user?.nama?.split(' ')[0] || 'Admin'}
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Ringkasan performa studio, transaksi, dan jadwal terkini.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {quickActions.map(action => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-200 transition-all"
            >
              <span className="text-primary-400">{action.icon}</span>
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Bento KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        <MetricCard
          accent
          icon={<FaMoneyBillWave />}
          label="Total Pendapatan"
          value={formatRupiah(ov.totalRevenue)}
          tag="Revenue"
          onClick={() => navigate('/admin/reports')}
        />
        <MetricCard
          icon={<FaCalendarCheck />}
          label="Total Booking"
          value={ov.totalBookings || 0}
          tag="All time"
          onClick={() => navigate('/admin/bookings')}
        />
        <MetricCard
          icon={<FaClock />}
          label="Menunggu Konfirmasi"
          value={ov.pendingBookings || 0}
          tag={ov.pendingBookings > 0 ? 'Action' : 'Clear'}
          onClick={() => navigate('/admin/bookings?filter=pending')}
        />
        <MetricCard
          icon={<FaMoneyBillWave />}
          label="Pembayaran Pending"
          value={ov.pendingPayments || 0}
          tag={ov.pendingPayments > 0 ? 'Review' : 'Clear'}
          onClick={() => navigate('/admin/payments?filter=pending')}
        />
      </div>

      {/* Secondary KPI Strip */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        <MetricCard
          icon={<FaCheckCircle />}
          label="Booking Confirmed"
          value={ov.confirmedBookings || 0}
          onClick={() => navigate('/admin/bookings?filter=confirmed')}
        />
        <MetricCard
          icon={<FaUsers />}
          label="Total Customer"
          value={ov.totalCustomers || 0}
          onClick={() => navigate('/admin/users')}
        />
        <MetricCard
          icon={<FaStar />}
          label="Total Event"
          value={ov.totalEvents || 0}
          onClick={() => navigate('/admin/events')}
        />
        <MetricCard
          icon={<FaStar />}
          label="Event Pending"
          value={ov.pendingEvents || 0}
          onClick={() => navigate('/admin/events?filter=pending')}
        />
      </div>

      {/* Analytics Row */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Booking per Bulan */}
        <div className="card p-6 lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mb-1">Trend</p>
              <h3 className="font-display font-semibold text-lg text-white">Booking Per Bulan</h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-zinc-400">
              Monthly
            </span>
          </div>

          {!stats?.bookingPerMonth?.length ? (
            <div className="py-12 text-center border border-dashed border-white/[0.08] rounded-xl">
              <p className="text-zinc-500 text-sm">Belum ada data booking bulan ini.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {stats.bookingPerMonth.map(b => (
                <div key={b.bulan} className="flex items-center gap-4">
                  <span className="font-mono text-xs text-zinc-400 w-20 shrink-0">{b.bulan}</span>
                  <div className="flex-1 bg-white/[0.04] rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-full bg-primary-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max((b.total / maxMonth) * 100, 4)}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-white w-8 text-right">{b.total}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Studio Terpopuler */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mb-1">Leaderboard</p>
              <h3 className="font-display font-semibold text-lg text-white">Studio Terpopuler</h3>
            </div>
          </div>

          {!stats?.popularStudios?.length ? (
            <div className="py-12 text-center border border-dashed border-white/[0.08] rounded-xl">
              <p className="text-zinc-500 text-sm">Belum ada data studio terpopuler.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {stats.popularStudios.map((s, i) => (
                <div
                  key={s.nama_studio}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-comic text-sm border-2 border-black shadow-[2px_2px_0_#000] shrink-0 ${
                      i === 0
                        ? 'bg-primary-400 text-black'
                        : i === 1
                        ? 'bg-[#FFF8E7] text-black'
                        : 'bg-[#F7CF28] text-black'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-zinc-200 text-sm font-medium truncate">
                    {s.nama_studio}
                  </span>
                  <span className="font-mono text-xs text-primary-400 shrink-0">
                    {s.total_booking}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
