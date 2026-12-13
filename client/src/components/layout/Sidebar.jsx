import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FaTachometerAlt, FaBuilding, FaCalendarCheck,
  FaMoneyBillWave, FaStar, FaUsers, FaChartBar, FaSignOutAlt, FaTools, FaClock, FaTimes
} from 'react-icons/fa'

const baseNavItems = [
  { to: '/admin',                  icon: <FaTachometerAlt />, label: 'Dashboard',       end: true },
  { to: '/admin/studios',          icon: <FaBuilding />,      label: 'Studio' },
  { to: '/admin/event-packages',   icon: <FaStar />,          label: 'Paket Event' },
  { to: '/admin/event-equipment',  icon: <FaTools />,         label: 'Alat Event' },
  { to: '/admin/bookings',         icon: <FaCalendarCheck />, label: 'Booking' },
  { to: '/admin/payments',         icon: <FaMoneyBillWave />, label: 'Pembayaran' },
  { to: '/admin/events',           icon: <FaStar />,          label: 'Event Request' },
  { to: '/admin/shifts',           icon: <FaClock />,          label: 'Shift Operator' },
  { to: '/admin/users',            icon: <FaUsers />,         label: 'Pengguna' },
  { to: '/admin/reports',          icon: <FaChartBar />,      label: 'Laporan', adminOnly: true },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = baseNavItems.filter(item => {
    if (item.adminOnly && user?.role !== 'admin') return false
    return true
  })

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 bg-dark-800/95 backdrop-blur-xl border-r border-white/[0.07] flex flex-col safe-top safe-bottom transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo Header */}
        <div className="px-5 py-5 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Soundville" className="h-8 object-contain" />
            <div>
              <p className="font-display font-bold text-sm tracking-tight text-white">SOUNDVILLE</p>
              <p className="font-mono text-[10px] text-primary-400 uppercase tracking-widest">
                {user?.role === 'operator' ? 'Operator' : 'Admin'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup Menu"
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/[0.05] text-zinc-400 hover:text-white"
          >
            <FaTimes className="text-sm" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 min-h-[42px] rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-400 text-dark-900 font-semibold shadow-[0_4px_20px_rgba(200,255,0,0.2)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`
              }
            >
              <span className="text-sm">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-3 m-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-primary-400 rounded-full flex items-center justify-center text-xs font-bold text-dark-900 shrink-0">
              {user?.nama?.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{user?.nama}</p>
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider truncate">{user?.role || 'staff'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 min-h-[38px] text-xs font-medium text-zinc-300 hover:text-accent-400 bg-white/[0.03] hover:bg-accent-500/10 border border-white/[0.06] rounded-xl transition-all"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
