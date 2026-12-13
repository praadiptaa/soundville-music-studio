import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services'
import toast from 'react-hot-toast'
import { FaUser, FaEnvelope, FaLock, FaPhone, FaArrowLeft } from 'react-icons/fa'

const schema = yup.object({
  nama:              yup.string().min(3,'Minimal 3 karakter').required('Nama wajib diisi'),
  email:             yup.string().email('Format email tidak valid').required('Email wajib diisi'),
  no_hp:             yup.string().min(10,'Nomor HP tidak valid'),
  password:          yup.string().min(6,'Password minimal 6 karakter').required('Password wajib diisi'),
  konfirmasi_password: yup.string()
    .oneOf([yup.ref('password')], 'Password tidak cocok')
    .required('Konfirmasi password wajib diisi'),
})

export default function Register() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (values) => {
    setLoading(true)
    try {
      const { data } = await authService.register({
        nama: values.nama, email: values.email, password: values.password, no_hp: values.no_hp,
      })
      login(data.data.user, data.data.token)
      toast.success('Registrasi berhasil! Selamat datang di Soundville.')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registrasi gagal')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { name:'nama',                type:'text',     icon:<FaUser />,     placeholder:'Nama lengkap',      label:'Nama Lengkap' },
    { name:'email',               type:'email',    icon:<FaEnvelope />, placeholder:'nama@email.com',    label:'Email' },
    { name:'no_hp',               type:'tel',      icon:<FaPhone />,    placeholder:'08xxxxxxxxxx',      label:'No. HP / WhatsApp' },
    { name:'password',            type:'password', icon:<FaLock />,     placeholder:'Minimal 6 karakter',label:'Password' },
    { name:'konfirmasi_password', type:'password', icon:<FaLock />,     placeholder:'Ulangi password',   label:'Konfirmasi Password' },
  ]

  return (
    <div className="min-h-screen bg-dark-900 bg-grid-subtle flex items-center justify-center px-5 py-12 safe-top safe-bottom">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-white mb-8 transition-colors">
          <FaArrowLeft className="text-[10px]" />
          Kembali
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-2.5 mb-6">
            <img src="/logo.png" alt="Soundville" className="h-9 object-contain" />
            <span className="font-display font-bold text-sm tracking-tight text-white">SOUNDVILLE</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">Create account.</h1>
          <p className="text-zinc-400 text-sm mt-1.5">Daftar gratis dan mulai booking studio online.</p>
        </div>

        <div className="card p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {fields.map(f => (
              <div key={f.name}>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">{f.label}</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-xs">{f.icon}</span>
                  <input
                    {...register(f.name)}
                    type={f.type}
                    placeholder={f.placeholder}
                    className="input-field pl-10"
                  />
                </div>
                {errors[f.name] && <p className="text-accent-400 text-xs mt-1.5">{errors[f.name].message}</p>}
              </div>
            ))}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? 'Mendaftar...' : 'Buat Akun'}
            </button>
          </form>

          <p className="mt-6 text-center text-zinc-400 text-sm">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">Masuk</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
