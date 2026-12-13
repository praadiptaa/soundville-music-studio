import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services'
import toast from 'react-hot-toast'
import { FaEnvelope, FaLock, FaArrowLeft } from 'react-icons/fa'

const schema = yup.object({
  email:    yup.string().email('Format email tidak valid').required('Email wajib diisi'),
  password: yup.string().min(6, 'Password minimal 6 karakter').required('Password wajib diisi'),
})

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) })

  if (user) {
    navigate(['admin', 'operator'].includes(user.role) ? '/admin' : '/dashboard')
    return null
  }

  const onSubmit = async (values) => {
    setLoading(true)
    try {
      const { data } = await authService.login(values)
      login(data.data.user, data.data.token)
      toast.success(`Selamat datang, ${data.data.user.nama}!`)
      navigate(['admin', 'operator'].includes(data.data.user.role) ? '/admin' : '/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 bg-grid-subtle flex items-center justify-center px-5 py-12 safe-top safe-bottom">
      <div className="w-full max-w-md">
        {/* Back link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-white mb-8 transition-colors">
          <FaArrowLeft className="text-[10px]" />
          Kembali
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2.5 mb-6">
            <img src="/logo.png" alt="Soundville" className="h-9 object-contain" />
            <span className="font-display font-bold text-sm tracking-tight text-white">SOUNDVILLE</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">Welcome back.</h1>
          <p className="text-zinc-400 text-sm mt-1.5">Masuk untuk mengelola booking & sesi studiomu.</p>
        </div>

        <div className="card p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="nama@email.com"
                  className="input-field pl-10"
                />
              </div>
              {errors.email && <p className="text-accent-400 text-xs mt-1.5">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
                <input
                  {...register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="input-field pl-10"
                />
              </div>
              {errors.password && <p className="text-accent-400 text-xs mt-1.5">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <p className="mt-6 text-center text-zinc-400 text-sm">
            Belum punya akun?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
