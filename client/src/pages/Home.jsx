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
    badgeBg: 'bg-primary-400 text-black',
    shadow: 'hover:shadow-[7px_7px_0_#C8FF00]',
  },
  {
    num: '02',
    icon: <FaBolt />,
    title: 'Jadwal Real-Time',
    desc: 'Deteksi anti-bentrok otomatis. Slot yang kamu lihat selalu sinkron dengan studio.',
    badgeBg: 'bg-[#00E5FF] text-black',
    shadow: 'hover:shadow-[7px_7px_0_#00E5FF]',
  },
  {
    num: '03',
    icon: <FaStar />,
    title: 'Event & Rental',
    desc: 'Sound system, lighting, dan produksi live music untuk gigs hingga private gathering.',
    badgeBg: 'bg-[#FF3B6B] text-white',
    shadow: 'hover:shadow-[7px_7px_0_#FF3B6B]',
  },
]

const marqueeItems = [
  'RECORDING STUDIO', 'BAND REHEARSAL', 'PODCAST & VOCAL', 'LIVE EVENTS',
  'SOUND SYSTEM RENTAL', 'MALANG, ID', 'OPEN DAILY',
]

export default function Home() {
  return (
    <div className="min-h-screen text-zinc-100">
      <Navbar />

      {/* HERO — Neo-Brutalist Comic Studio */}
      <section className="relative overflow-hidden bg-grid-subtle border-b-2 border-white/15">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#101016]/40 to-[#101016]" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-14 pb-20 sm:pt-24 sm:pb-28 text-center">
          {/* Floating Comic Stickers (Desktop/Tablet) */}
          <span className="hidden md:inline-flex comic-sticker bg-[#FFD600] text-black text-lg absolute top-14 left-6 -rotate-6 animate-wobble">
            OPEN DAILY!
          </span>
          <span
            className="hidden md:inline-flex comic-sticker bg-[#FF3B6B] text-white text-lg absolute top-24 right-6 rotate-6 animate-wobble"
            style={{ animationDelay: '0.6s' }}
          >
            NO BENTROK!
          </span>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 glass-pill mb-7">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-400" />
            </span>
            <span>Malang, ID · Music Studio</span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.7rem,7.6vw,6rem)] text-white text-comic-shadow mb-6">
            Sound built for<br />
            <span className="inline-block bg-primary-400 text-black px-3 sm:px-5 py-0.5 border-2 border-black shadow-[5px_5px_0_#000] -rotate-1 hover:rotate-1 transition-transform duration-200 mt-1">
              next-gen
            </span>{' '}
            creators!
          </h1>

          <p className="text-zinc-300 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-medium">
            Studio rekaman, ruang latihan, dan produksi event musik dengan standar akustik profesional.
            Book slotmu dalam hitungan detik!
          </p>

          {/* Tactile Comic CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link to="/studios" className="btn-primary w-full sm:w-auto px-9 py-3.5 text-base group">
              Explore Studio
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/register" className="btn-secondary w-full sm:w-auto px-9 py-3.5 text-base">
              Daftar Gratis
            </Link>
          </div>

          {/* Chunky Comic Equalizer */}
          <div className="flex justify-center mb-12">
            <SoundwaveEqualizer active={true} />
          </div>

          {/* Comic Stats Cards */}
          <div className="grid grid-cols-3 max-w-2xl mx-auto gap-3 sm:gap-5">
            {[
              ['3+', 'Studio Rooms', 'bg-[#FFD600] text-black'],
              ['500+', 'Sessions', 'bg-[#00E5FF] text-black'],
              ['24/7', 'Online', 'bg-[#FF3B6B] text-white'],
            ].map(([num, label, tone]) => (
              <div
                key={label}
                className="bg-[#16161f] border-2 border-white/20 rounded-2xl p-3.5 sm:p-5 shadow-[4px_4px_0_#000] hover:-translate-y-1 hover:shadow-[6px_6px_0_#C8FF00] transition-all duration-150"
              >
                <span className={`inline-block font-comic text-xl sm:text-3xl tracking-wider px-2.5 py-0.5 rounded-lg border-2 border-black shadow-[2px_2px_0_#000] ${tone}`}>
                  {num}
                </span>
                <p className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMIC TICKER BANNER */}
      <div className="overflow-hidden border-y-2 border-black bg-primary-400 text-black py-3 shadow-[0_4px_0_#000]">
        <div className="animate-marquee flex items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 font-comic text-xl tracking-[0.08em] whitespace-nowrap">
              {item}
              <span className="inline-block w-2.5 h-2.5 rotate-45 bg-[#FF3B6B] border border-black" />
            </span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="comic-sticker bg-[#00E5FF] text-black text-base -rotate-2 mb-3">
              WHY SOUNDVILLE?
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-comic-shadow leading-tight">
              Simple booking.<br className="hidden sm:block" /> Serious sound.
            </h2>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base max-w-sm">
            Dirancang biar musisi, podcaster, dan event organizer bisa fokus berkarya tanpa ribet urusan teknis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f, idx) => (
            <ScrollAnimation key={f.title} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className={`bg-[#16161f] rounded-2xl border-2 border-white/20 p-7 h-full shadow-[5px_5px_0_#000] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 ${f.shadow} group`}>
                <div className="flex items-center justify-between mb-7">
                  <span className={`w-12 h-12 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-lg transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105 ${f.badgeBg}`}>
                    {f.icon}
                  </span>
                  <span className="font-comic text-2xl tracking-wider text-zinc-500 group-hover:text-white transition-colors">
                    #{f.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2.5">
                  {f.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* COMIC PANEL GALLERY */}
      <section id="studio" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 border-t-2 border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="comic-sticker bg-[#FFD600] text-black text-base rotate-1 mb-3">
              INSIDE THE ROOM
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-comic-shadow">
              Galeri Studio
            </h2>
          </div>
          <Link to="/studios" className="btn-secondary px-5 py-2 text-xs">
            Lihat semua & harga
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {[
            { img: '/drum-set.jpg', label: '01 · DRUMS', title: 'Set Drum Akustik', tag: 'bg-primary-400 text-black' },
            { img: '/guitar-set.jpg', label: '02 · STRINGS', title: 'Set Gitar & Rig', tag: 'bg-[#00E5FF] text-black' },
            { img: '/amps.jpg', label: '03 · AUDIO', title: 'Amplifier & PA', tag: 'bg-[#FF3B6B] text-white' },
          ].map((item, idx) => (
            <ScrollAnimation key={item.title} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-[#16161f] border-2 border-white/25 shadow-[6px_6px_0_#000] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_#C8FF00]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`comic-sticker text-sm -rotate-3 ${item.tag}`}>{item.label}</span>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="font-display font-bold text-xl text-white text-comic-shadow">
                    {item.title}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* EVENT SECTION */}
      <section id="event" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 border-t-2 border-white/10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <ScrollAnimation animation="slide-in-left">
            <div>
              <span className="comic-sticker bg-[#FF3B6B] text-white text-base -rotate-2 mb-3">
                LIVE PRODUCTION
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-comic-shadow mb-5 leading-tight">
                Layanan Event &<br />Sound Rental.
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                Dari gigs intim, live akustik, open mic night, sampai private gathering. Tim teknis dan perlengkapan kami siap support acaramu dari soundcheck sampai selesai!
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-9">
                {[
                  'Gigs & Performances',
                  'Live Akustik',
                  'Open Mic Night',
                  'Private Gathering',
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#16161f] border-2 border-white/15 shadow-[3px_3px_0_#000] hover:border-primary-400 hover:-translate-y-0.5 transition-all"
                  >
                    <span className="w-6 h-6 rounded-lg bg-primary-400 text-black border-2 border-black flex items-center justify-center shrink-0 text-[10px]">
                      <FaCheck />
                    </span>
                    <span className="text-sm font-semibold text-white">{service}</span>
                  </div>
                ))}
              </div>

              <Link to="/event-request" className="btn-primary px-8 py-3.5 group">
                Request Event
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="slide-in-right">
            <div className="relative rounded-2xl overflow-hidden border-2 border-white/25 bg-[#16161f] shadow-[7px_7px_0_#00E5FF] aspect-[4/3] flex items-end p-7 sm:p-9">
              <img
                src="/studio-hero.jpg"
                alt="Soundville Live Event"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              <div className="relative z-10 max-w-md">
                <span className="comic-sticker bg-primary-400 text-black text-sm rotate-1 mb-3">
                  ALL-IN-ONE CREW
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white text-comic-shadow mb-2">
                  Skala kecil hingga menengah.
                </h3>
                <p className="text-zinc-200 text-sm leading-relaxed">
                  Sound system, lighting, MC berpengalaman, dan paket harga transparan siap disesuaikan dengan kebutuhan venue.
                </p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* POP ART CTA BANNER */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary-400 bg-halftone-dark text-black border-2 border-black shadow-[8px_8px_0_#000] p-10 sm:p-16 text-center">
          <span className="comic-sticker bg-[#FFD600] text-black text-base -rotate-3 mb-4">
            LET&apos;S JAM!
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Lock your next session.
          </h2>
          <p className="text-black/80 font-medium text-sm sm:text-base max-w-md mx-auto mb-8">
            Buat akun gratis dan langsung cek ketersediaan studio real-time hari ini.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 bg-black hover:bg-[#1a1a24] text-primary-400 font-bold text-base px-9 py-3.5 min-h-[48px] rounded-xl border-2 border-black shadow-[4px_4px_0_#FF3B6B] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FF3B6B] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
          >
            Mulai Sekarang
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </section>

      {/* CONTACT & SOCIALS */}
      <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 border-t-2 border-white/10">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-10">
          <div className="card p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <span className="comic-sticker bg-[#00E5FF] text-black text-sm -rotate-2 mb-3">FIND US</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-comic-shadow mb-6">
                Kunjungi Studio
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-primary-400 text-black border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt />
                  </span>
                  <div>
                    <p className="font-bold text-white text-sm">Alamat</p>
                    <p className="text-zinc-400 text-sm mt-0.5 leading-relaxed">
                      Jl. Bougenvile No.21A, Jatimulyo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65141
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#FFD600] text-black border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0">
                    <FaPhoneAlt className="text-sm" />
                  </span>
                  <div>
                    <p className="font-bold text-white text-sm">Telepon / WhatsApp</p>
                    <a href="tel:+62851658308971" className="text-zinc-300 hover:text-primary-400 text-sm mt-0.5 inline-block transition-colors">
                      0851-6583-0897
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#FF3B6B] text-white border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0">
                    <FaClock className="text-sm" />
                  </span>
                  <div>
                    <p className="font-bold text-white text-sm">Jam Operasional</p>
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

          <div className="rounded-2xl overflow-hidden border-2 border-white/20 shadow-[6px_6px_0_#000] min-h-[300px]">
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
            className="card p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-[#FF3B6B] border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-xl text-white group-hover:rotate-6 transition-transform">
                <FaInstagram />
              </span>
              <div>
                <p className="font-display font-bold text-white">Instagram</p>
                <p className="font-mono text-xs text-zinc-400">@soundvillemusic</p>
              </div>
            </div>
            <FaArrowRight className="text-zinc-400 group-hover:text-primary-400 group-hover:translate-x-1 transition-all text-sm" />
          </a>

          <a
            href="https://www.tiktok.com/@soundville.studio4"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-[#00E5FF] border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-xl text-black group-hover:-rotate-6 transition-transform">
                <FaTiktok />
              </span>
              <div>
                <p className="font-display font-bold text-white">TikTok</p>
                <p className="font-mono text-xs text-zinc-400">@soundville.studio4</p>
              </div>
            </div>
            <FaArrowRight className="text-zinc-400 group-hover:text-primary-400 group-hover:translate-x-1 transition-all text-sm" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-white/15 bg-[#0c0c12] py-8 safe-bottom">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-400 border border-black" />
            <span className="font-comic text-base tracking-wider text-white">SOUNDVILLE</span>
            <span>· Music Studio & Creative Space</span>
          </div>
          <p className="font-mono text-[11px]">© 2026 Soundville Music Studio</p>
        </div>
      </footer>
    </div>
  )
}
