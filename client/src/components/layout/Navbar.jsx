import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaChevronDown, FaArrowRight } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

/**
 * Navbar Navigasi Utama — Minimalist Glassmorphism (MacBook / iOS / Android ready)
 */
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [bookingDropdown, setBookingDropdown] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setBookingDropdown(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleBookingSelect = (path) => {
    navigate(path)
    setBookingDropdown(false)
    setOpen(false)
  }

  return (
    <nav
      className={`sticky top-0 z-50 safe-top transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-dark-900/40 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src="/logo.png" alt="Soundville" className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
            <span className="hidden sm:inline-flex items-center gap-1.5 font-display font-bold text-sm tracking-tight text-white">
              SOUNDVILLE
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {!user && (
              <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] rounded-full p-1 mr-4">
                <a href="/#studio" className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all">
                  Studio
                </a>
                <a href="/#event" className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all">
                  Event
                </a>
                <a href="/#contact" className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all">
                  Kontak
                </a>
              </div>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                {['admin', 'operator'].includes(user.role) ? (
                  <Link
                    to="/admin"
                    className="px-4 py-2 rounded-full text-xs font-medium text-zinc-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all"
                  >
                    {user.role === 'operator' ? 'Panel Operator' : 'Dashboard Admin'}
                  </Link>
                ) : (
                  <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] rounded-full p-1">
                    {/* Booking Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                      <button
                        onClick={() => setBookingDropdown(!bookingDropdown)}
                        className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all flex items-center gap-1.5"
                      >
                        Booking
                        <FaChevronDown className={`text-[10px] transition-transform duration-200 ${bookingDropdown ? 'rotate-180' : ''}`} />
                      </button>

                      {bookingDropdown && (
                        <div className="absolute top-full left-0 mt-2.5 w-52 bg-dark-800/95 backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-2xl p-1.5 z-50">
                          <button
                            onClick={() => handleBookingSelect('/studios')}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl text-zinc-200 hover:bg-primary-400 hover:text-dark-900 transition-colors text-xs font-medium flex items-center justify-between"
                          >
                            Booking Studio
                            <FaArrowRight className="text-[10px] opacity-60" />
                          </button>
                          <button
                            onClick={() => handleBookingSelect('/event-request')}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl text-zinc-200 hover:bg-primary-400 hover:text-dark-900 transition-colors text-xs font-medium flex items-center justify-between"
                          >
                            Request Event
                            <FaArrowRight className="text-[10px] opacity-60" />
                          </button>
                        </div>
                      )}
                    </div>

                    <Link to="/dashboard" className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all">
                      Dashboard
                    </Link>
                    <Link to="/bookings" className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all">
                      Riwayat
                    </Link>
                  </div>
                )}

                <div className="flex items-center gap-2 ml-3 pl-3 border-l border-white/[0.08]">
                  <div className="flex items-center gap-2 bg-white/[0.04] px-3 py-1.5 rounded-full border border-white/[0.08]">
                    <span className="w-5 h-5 rounded-full bg-primary-400 text-dark-900 flex items-center justify-center text-[10px] font-bold">
                      {user.nama?.charAt(0).toUpperCase() || <FaUser />}
                    </span>
                    <span className="text-xs font-medium text-zinc-200 max-w-[120px] truncate">{user.nama}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    aria-label="Logout"
                    className="p-2 rounded-full text-zinc-400 hover:text-accent-400 hover:bg-accent-500/10 transition-all"
                  >
                    <FaSignOutAlt className="text-sm" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 rounded-full text-xs font-medium text-zinc-300 hover:text-white transition-colors">
                  Masuk
                </Link>
                <Link to="/register" className="btn-primary text-xs py-2 px-5 min-h-[36px]">
                  Daftar
                </Link>
              </div>
            )}
          </div>

          {/* Mobile toggle (44px touch target) */}
          <button
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-200 active:scale-95 transition-transform"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden border-t border-white/[0.07] py-4 space-y-2 safe-bottom">
            {!user && (
              <div className="space-y-1">
                <a href="/#studio" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>Studio</a>
                <a href="/#event" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>Event</a>
                <a href="/#contact" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>Kontak</a>
              </div>
            )}

            {user ? (
              <div className="space-y-1">
                {['admin', 'operator'].includes(user.role) ? (
                  <Link to="/admin" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>
                    {user.role === 'operator' ? 'Panel Operator' : 'Dashboard Admin'}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => setBookingDropdown(!bookingDropdown)}
                      className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium"
                    >
                      Booking
                      <FaChevronDown className={`text-xs transition-transform ${bookingDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {bookingDropdown && (
                      <div className="pl-3 space-y-1">
                        <button
                          onClick={() => handleBookingSelect('/studios')}
                          className="w-full text-left flex items-center min-h-[44px] px-3 rounded-xl text-zinc-300 bg-white/[0.03] text-sm"
                        >
                          Booking Studio
                        </button>
                        <button
                          onClick={() => handleBookingSelect('/event-request')}
                          className="w-full text-left flex items-center min-h-[44px] px-3 rounded-xl text-zinc-300 bg-white/[0.03] text-sm"
                        >
                          Request Event
                        </button>
                      </div>
                    )}
                    <Link to="/dashboard" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>Dashboard</Link>
                    <Link to="/bookings" className="flex items-center min-h-[44px] px-3 rounded-xl text-zinc-200 hover:bg-white/[0.05] text-sm font-medium" onClick={() => setOpen(false)}>Riwayat</Link>
                  </>
                )}

                <div className="pt-3 mt-2 border-t border-white/[0.07] flex items-center justify-between px-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-primary-400 text-dark-900 flex items-center justify-center text-xs font-bold">
                      {user.nama?.charAt(0).toUpperCase()}
                    </span>
                    <span className="text-sm font-medium text-zinc-200">{user.nama}</span>
                  </div>
                  <button
                    onClick={() => { handleLogout(); setOpen(false) }}
                    className="px-3.5 py-2 rounded-full text-xs font-medium text-accent-400 bg-accent-500/10"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-3 mt-2 border-t border-white/[0.07] grid grid-cols-2 gap-2">
                <Link to="/login" className="btn-secondary text-sm py-2.5" onClick={() => setOpen(false)}>Masuk</Link>
                <Link to="/register" className="btn-primary text-sm py-2.5" onClick={() => setOpen(false)}>Daftar</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
