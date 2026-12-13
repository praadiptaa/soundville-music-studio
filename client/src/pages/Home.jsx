import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import SoundwaveEqualizer from '../components/ui/SoundwaveEqualizer'
import ScrollAnimation from '../components/ui/ScrollAnimation'
import GoogleMap from '../components/ui/GoogleMap'
import {
  FaArrowRight, FaMapMarkerAlt, FaInstagram, FaTiktok,
  FaCalendarAlt, FaBolt, FaStar, FaPhoneAlt, FaClock, FaCheck
} from 'react-icons/fa'

const features = [
  {
    num: '01',
    icon: <FaCalendarAlt />,
    title: 'Booking Instan',
    desc: 'Pilih ruangan, tanggal, dan jam langsung dari browser tanpa chat bolak-balik.',
  },
  {
    num: '02',
    icon: <FaBolt />,
    title: 'Jadwal Real-Time',
    desc: 'Deteksi anti-bentrok otomatis. Slot yang kamu lihat selalu sinkron dengan studio.',
  },
  {
    num: '03',
    icon: <FaStar />,
    title: 'Event & Rental',
    desc: 'Sound system, lighting, dan produksi live music untuk gigs hingga private gathering.',
  },
]

const marqueeItems = [
  'RECORDING STUDIO', 'BAND REHEARSAL', 'PODCAST & VOCAL', 'LIVE EVENTS',
  'SOUND SYSTEM RENTAL', 'MALANG, ID', 'OPEN DAILY',
]

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-900 text-zinc-100">
      <Navbar />

      {/* HERO — Editorial Gen-Z Agency × MacBook Minimalist */}
      <section className="relative overflow-hidden bg-grid-subtle border-b border-white/[0.06]">
        {/* Soft ambient light (safe for iOS/Android Safari, no fixed bg) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-900/20 via-dark-900/70 to-dark-900" />
        <div className="pointer-events-none absolute top-[-120px] left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-primary-400/[0.09] blur-[120px] rounded-full" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 glass-pill mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400" />
            </span>
            <span>Malang, ID · Studio & Creative Space</span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.6rem,7.2vw,5.75rem)] text-white mb-7">
            Sound built for<br />
            <span className="text-primary-400">next-gen</span> creators.
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-normal">
            Studio rekaman, ruang latihan, dan produksi event musik dengan standar akustik profesional.
            Book slotmu dalam hitungan detik.
          </p>

          {/* CTA pills */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
            <Link to="/studios" className="btn-primary w-full sm:w-auto px-8 py-3.5 text-sm">
              Explore Studio
              <FaArrowRight className="text-xs" />
            </Link>
            <Link to="/register" className="btn-secondary w-full sm:w-auto px-8 py-3.5 text-sm">
              Daftar Gratis
            </Link>
          </div>

          {/* Equalizer */}
          <div className="flex justify-center mb-12 opacity-80">
            <SoundwaveEqualizer active={true} />
          </div>

          {/* Minimal stats strip */}
          <div className="grid grid-cols-3 max-w-2xl mx-auto pt-8 border-t border-white/[0.08] gap-4">
            {[
              ['3+', 'Studio Rooms'],
              ['500+', 'Sessions Booked'],
              ['24/7', 'Online Access'],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <p className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-white">
                  {num}
                </p>
                <p className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="overflow-hidden border-b border-white/[0.06] bg-dark-800/50 py-3.5">
        <div className="animate-marquee flex items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-xs tracking-[0.2em] text-zinc-400 whitespace-nowrap">
              {item}
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            </span>
          ))}
        </div>
      </div>

      {/* BENTO FEATURES */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary-400 mb-3">Why Soundville</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Simple booking.<br className="hidden sm:block" /> Serious sound.
            </h2>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base max-w-sm">
            Dirancang biar musisi, podcaster, dan event organizer bisa fokus berkarya tanpa ribet urusan teknis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {features.map((f, idx) => (
            <ScrollAnimation key={f.title} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="card h-full flex flex-col justify-between p-7 hover:bg-dark-800 hover:-translate-y-1 transition-all duration-300 group">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-400 text-lg group-hover:bg-primary-400 group-hover:text-dark-900 transition-colors duration-300">
                      {f.icon}
                    </span>
                    <span className="font-mono text-xs text-zinc-600">{f.num}</span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-white mb-2.5">
                    {f.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* EDITORIAL GALLERY */}
      <section id="studio" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24 border-t border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary-400 mb-3">Inside the Room</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Galeri Studio
            </h2>
          </div>
          <Link to="/studios" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-primary-400 transition-colors">
            Lihat semua ruangan & harga
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {[
            { img: '/drum-set.jpg', label: '01 · DRUMS', title: 'Set Drum Akustik' },
            { img: '/guitar-set.jpg', label: '02 · STRINGS', title: 'Set Gitar & Rig' },
            { img: '/amps.jpg', label: '03 · AUDIO', title: 'Amplifier & PA' },
          ].map((item, idx) => (
            <ScrollAnimation key={item.title} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-dark-800 border border-white/[0.07]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/15 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary-400 mb-1">
                    {item.label}
                  </p>
                  <p className="font-display font-semibold text-lg text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* EVENT SECTION */}
      <section id="event" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24 border-t border-white/[0.06]">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <ScrollAnimation animation="slide-in-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary-400 mb-3">Live Production</p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-5 leading-tight">
                Layanan Event &<br />Sound Rental.
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                Dari gigs intim, live akustik, open mic night, sampai private gathering. Tim teknis dan perlengkapan kami siap support acaramu dari soundcheck sampai selesai.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-9">
                {[
                  'Gigs & Performances',
                  'Live Akustik',
                  'Open Mic Night',
                  'Private Gathering',
                ].map((service) => (
                  <div key={service} className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                    <span className="w-6 h-6 rounded-full bg-primary-400/15 text-primary-400 flex items-center justify-center shrink-0 text-[10px]">
                      <FaCheck />
                    </span>
                    <span className="text-sm font-medium text-zinc-200">{service}</span>
                  </div>
                ))}
              </div>

              <Link to="/event-request" className="btn-primary px-8 py-3.5">
                Request Event
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="slide-in-right">
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] bg-dark-800 aspect-[4/3] flex items-end p-7 sm:p-9">
              <img
                src="/studio-hero.jpg"
                alt="Soundville Live Event"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
              <div className="relative z-10 max-w-md">
                <span className="glass-pill mb-4">All-in-one Crew</span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  Skala kecil hingga menengah.
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Sound system, lighting, MC berpengalaman, dan paket harga transparan yang bisa disesuaikan dengan kebutuhan venue.
                </p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary-400 text-dark-900 p-10 sm:p-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-900/70 mb-3">Ready to Jam?</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Lock your next session.
          </h2>
          <p className="text-dark-900/75 text-sm sm:text-base max-w-md mx-auto mb-8">
            Buat akun gratis dan langsung cek ketersediaan studio real-time hari ini.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 bg-dark-900 hover:bg-dark-800 text-white font-semibold text-sm px-9 py-3.5 min-h-[46px] rounded-full transition-all active:scale-[0.98]"
          >
            Mulai Sekarang
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </section>

      {/* CONTACT & SOCIALS */}
      <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 border-t border-white/[0.06]">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-12">
          <div className="card p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary-400 mb-3">Find Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
                Kunjungi Studio
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-400 shrink-0">
                    <FaMapMarkerAlt />
                  </span>
                  <div>
                    <p className="font-medium text-white text-sm">Alamat</p>
                    <p className="text-zinc-400 text-sm mt-0.5 leading-relaxed">
                      Jl. Bougenvile No.21A, Jatimulyo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65141
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-400 shrink-0">
                    <FaPhoneAlt className="text-sm" />
                  </span>
                  <div>
                    <p className="font-medium text-white text-sm">Telepon / WhatsApp</p>
                    <a href="tel:+62851658308971" className="text-zinc-400 hover:text-primary-400 text-sm mt-0.5 inline-block transition-colors">
                      0851-6583-0897
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-400 shrink-0">
                    <FaClock className="text-sm" />
                  </span>
                  <div>
                    <p className="font-medium text-white text-sm">Jam Operasional</p>
                    <p className="text-zinc-400 text-sm mt-0.5">Buka setiap hari hingga 23:00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/place/SoundVille+Studio/@-7.9553895,112.6242538,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              <FaMapMarkerAlt className="text-xs" />
              Buka di Google Maps
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/[0.07] min-h-[300px]">
            <GoogleMap
              lat={-7.9553895}
              lng={112.6242538}
              zoom={17}
              title="Soundville Music Studio"
            />
          </div>
        </div>

        {/* Socials */}
        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href="https://www.instagram.com/soundvillemusic/"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-6 flex items-center justify-between group hover:border-white/20"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-xl text-white group-hover:bg-primary-400 group-hover:text-dark-900 transition-colors">
                <FaInstagram />
              </span>
              <div>
                <p className="font-display font-semibold text-white">Instagram</p>
                <p className="font-mono text-xs text-zinc-500">@soundvillemusic</p>
              </div>
            </div>
            <FaArrowRight className="text-zinc-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all text-sm" />
          </a>

          <a
            href="https://www.tiktok.com/@soundville.studio4"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-6 flex items-center justify-between group hover:border-white/20"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-xl text-white group-hover:bg-primary-400 group-hover:text-dark-900 transition-colors">
                <FaTiktok />
              </span>
              <div>
                <p className="font-display font-semibold text-white">TikTok</p>
                <p className="font-mono text-xs text-zinc-500">@soundville.studio4</p>
              </div>
            </div>
            <FaArrowRight className="text-zinc-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all text-sm" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 safe-bottom">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            <span className="font-display font-semibold text-zinc-300 tracking-tight">SOUNDVILLE</span>
            <span>· Music Studio & Creative Space</span>
          </div>
          <p className="font-mono text-[11px]">© 2026 Soundville Music Studio</p>
        </div>
      </footer>
    </div>
  )
}
