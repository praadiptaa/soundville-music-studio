import { useState } from 'react'
import Sidebar from './Sidebar'
import { FaBars } from 'react-icons/fa'

/**
 * Component Layout Halaman Admin & Operator — Minimalist MacBook / Mobile Ready
 */
export default function AdminLayout({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-dark-900 text-zinc-100">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Mobile Header Bar */}
        <header className="lg:hidden bg-dark-900/80 backdrop-blur-xl border-b border-white/[0.07] px-4 py-3 safe-top flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="w-10 h-10 flex items-center justify-center bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-primary-400 rounded-xl text-base transition-colors shrink-0"
              aria-label="Buka Menu Sidebar"
            >
              <FaBars />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <img src="/logo.png" alt="Soundville" className="h-7 object-contain shrink-0" />
              <span className="font-display font-bold text-white text-sm truncate">
                {title || 'Soundville Panel'}
              </span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto safe-bottom">
          {title && (
            <div className="hidden lg:flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
              <h1 className="font-display text-2xl font-bold tracking-tight text-white">
                {title}
              </h1>
              <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Soundville Console
              </span>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  )
}
