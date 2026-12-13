import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuth } from '../../context/AuthContext'
import {
  FaBars, FaSearch, FaTachometerAlt, FaCalendarCheck,
  FaMoneyBillWave, FaStar, FaBuilding, FaTools, FaClock, FaUsers, FaChartBar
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
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)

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
        <header className="sticky top-0 z-30 h-16 bg-dark-900/75 backdrop-blur-xl border-b border-white/[0.06] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 safe-top">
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
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary-400/10 border border-primary-400/20 font-mono text-[10px] uppercase tracking-wider text-primary-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                  Live
                </span>
              </div>
            </div>
          </div>

          {/* Global Command Palette Trigger (MacBook Cmd+K feel) */}
          <button
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2.5 h-9 px-3 sm:px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-zinc-400 hover:text-zinc-200 text-xs transition-all shrink-0"
          >
            <FaSearch className="text-[11px]" />
            <span className="hidden sm:inline">Cari fitur...</span>
            <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </button>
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
