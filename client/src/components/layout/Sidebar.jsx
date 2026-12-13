import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FaTachometerAlt, FaBuilding, FaCalendarCheck,
  FaMoneyBillWave, FaStar, FaUsers, FaChartBar, FaSignOutAlt, FaTools, FaClock, FaTimes, FaHome
} from 'react-icons/fa'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { to: '/admin', icon: <FaTachometerAlt />, label: 'Dashboard', end: true },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/admin/bookings', icon: <FaCalendarCheck />, label: 'Booking' },
      { to: '/admin/payments', icon: <FaMoneyBillWave />, label: 'Pembayaran' },
      { to: '/admin/events',   icon: <FaStar />,          label: 'Event Request' },
      { to: '/admin/shifts',   icon: <FaClock />,         label: 'Shift Operator' },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { to: '/admin/studios',         icon: <FaBuilding />, label: 'Studio' },
      { to: '/admin/event-packages',  icon: <FaStar />,     label: 'Paket Event' },
      { to: '/admin/event-equipment', icon: <FaTools />,    label: 'Alat Event' },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { to: '/admin/users',   icon: <FaUsers />,    label: 'Pengguna' },
      { to: '/admin/reports', icon: <FaChartBar />, label: 'Laporan', adminOnly: true },
    ],
  },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Rail */}
      <aside
        className={`fixed lg:sticky lg:top-0 lg:h-screen top-0 bottom-0 left-0 z-50 w-[260px] shrink-0 bg-[#14141e] border-r-2 border-white/15 flex flex-col safe-top safe-bottom transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand */}
        <div className="px-5 h-16 border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/logo.png" alt="Soundville" className="h-8 w-auto object-contain" />
            <div className="min-w-0">
              <p className="font-display font-bold text-sm tracking-tight text-white flex items-center gap-1.5">
                SOUNDVILLE
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
              </p>
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest leading-none mt-0.5">
                {user?.role === 'operator' ? 'Operator Console' : 'Studio Console'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup Menu"
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.05] text-zinc-400 hover:text-white"
          >
            <FaTimes className="text-xs" />
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navGroups.map(group => {
            const visibleItems = group.items.filter(item => !item.adminOnly || user?.role === 'admin')
            if (visibleItems.length === 0) return null
            return (
              <div key={group.label}>
                <p className="px-3 mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                  {group.label}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map(item => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 min-h-[40px] rounded-xl text-[13px] font-semibold transition-all duration-150 ${
                          isActive
                            ? 'bg-primary-400 text-black border-2 border-black shadow-[3px_3px_0_#000] -translate-x-0.5'
                            : 'text-zinc-400 hover:text-white hover:bg-white/[0.06] border-2 border-transparent'
                        }`
                      }
                    >
                      <span className="text-[13px] shrink-0">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}
        </nav>

        {/* Bottom Footer */}
        <div className="p-3 border-t border-white/[0.06] space-y-2 shrink-0">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
          >
            <FaHome className="text-xs" />
            Lihat Website Publik
          </NavLink>

          <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-8 h-8 bg-primary-400 rounded-full flex items-center justify-center text-xs font-bold text-dark-900 shrink-0">
                {user?.nama?.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user?.nama}</p>
                <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider truncate">
                  {user?.role || 'staff'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-1.5 min-h-[36px] text-xs font-medium text-zinc-300 hover:text-accent-400 bg-white/[0.03] hover:bg-accent-500/10 border border-white/[0.06] rounded-xl transition-all"
            >
              <FaSignOutAlt className="text-[11px]" />
              Keluar
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
