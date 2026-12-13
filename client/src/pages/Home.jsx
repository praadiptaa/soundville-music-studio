import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import StudioTurntable from '../components/ui/StudioTurntable'
import SoundwaveEqualizer from '../components/ui/SoundwaveEqualizer'
import ScrollAnimation from '../components/ui/ScrollAnimation'
import GoogleMap from '../components/ui/GoogleMap'
import {
  FaArrowRight, FaMapMarkerAlt, FaInstagram, FaTiktok,
  FaPhoneAlt, FaClock, FaCheck
} from 'react-icons/fa'

const tracklist = [
  {
    track: 'TRACK 01',
    title: 'Booking Langsung, Tanpa Ribet Login',
    desc: 'Pilih ruangan, tanggal, dan jam mainmu dari kalender real-time. Isi nama & WA, upload bukti QRIS, langsung beres.',
    tag: 'INSTANT',
    tagColor: 'bg-primary-400 text-black',
  },
  {
    track: 'TRACK 02',
    title: 'Jadwal Akurat & Anti-Bentrok',
    desc: 'Slot yang sudah terisi otomatis terkunci. Mau ubah jadwal? Ada fitur Reschedule yang sinkron langsung sama kalender.',
    tag: 'SYNCED',
    tagColor: 'bg-[#FFF8E7] text-black',
  },
  {
    track: 'TRACK 03',
    title: 'Dari Latihan Band Sampai Live Gigs',
    desc: 'Butuh sound system, lighting, atau paket event akustik & private gathering? Tim produksi kami siap bantu dari soundcheck.',
    tag: 'EO & GEAR',
    tagColor: 'bg-[#C9332B] text-white',
  },
]

const marqueeItems = [
  'RECORDING STUDIO', 'BAND REHEARSAL', 'PODCAST & VOCAL', 'LIVE GIGS & EO',
  'SOUND RENTAL', 'MALANG, ID', '10:00 – 22:00 WIB',
]

export default function Home() {
  return (
    <div className="min-h-screen text-[#FFF8E7]">
      <Navbar />

      {/* HERO — Asymmetric Comic Poster × Music Studio Deck */}
      <section className="relative overflow-hidden bg-grid-subtle border-b-2 border-white/15">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#0E0E11]/45 to-[#0E0E11]" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="comic-sticker bg-primary-400 text-black text-sm -rotate-2">
                  VOL. 04 · MALANG
                </span>
                <span className="comic-sticker bg-[#C9332B] text-white text-sm rotate-1">
                  OPEN 10:00–22:00
                </span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.96] text-[clamp(2.6rem,6vw,4.85rem)] text-white text-comic-shadow">
                Ruang latihan,<br />
                rekaman, &amp;{' '}
                <span className="inline-block bg-primary-400 text-black px-3 py-0.5 border-2 border-black shadow-[5px_5px_0_#000] -rotate-1 hover:rotate-1 transition-transform">
                  panggung
                </span>
                <br />
                anak musik.
              </h1>

              <p className="text-zinc-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Gak perlu tunggu admin balas chat buat cek ruang kosong. Lihat kalender SoundVille, kunci jam mainmu mulai DP Rp 20.000, dan langsung gas nge-jam!
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <Link to="/studios" className="btn-primary px-8 py-3.5 text-base group">
                  Booking Studio
                  <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/event-request" className="btn-secondary px-7 py-3.5 text-sm">
                  Sewa Alat / Event
                </Link>
              </div>

              {/* Bottom Strip: Equalizer + Quick Facts */}
              <div className="pt-6 border-t-2 border-white/10 flex flex-wrap items-center gap-6">
                <SoundwaveEqualizer active={true} />
                <div className="flex flex-wrap gap-5 text-xs font-mono text-zinc-400">
                  <div>
                    <p className="text-white font-bold text-sm">DP 20K</p>
                    <p>Slot Langsung Aman</p>
                  </div>
                  <div className="border-l border-white/15 pl-5">
                    <p className="text-white font-bold text-sm">NO LOGIN</p>
                    <p>Isi Nama &amp; WA Aja</p>
                  </div>
                  <div className="border-l border-white/15 pl-5">
                    <p className="text-primary-400 font-bold text-sm">10–22 WIB</p>
                    <p>Buka Setiap Hari</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Turntable Deck */}
            <div className="lg:col-span-5">
              <StudioTurntable />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TAPE BANNER */}
      <div className="overflow-hidden border-y-2 border-black bg-primary-400 text-black py-2.5 shadow-[0_4px_0_#000]">
        <div className="animate-marquee flex items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 font-comic text-xl tracking-[0.08em] whitespace-nowrap">
              {item}
              <span className="inline-block w-2.5 h-2.5 rotate-45 bg-[#C9332B] border border-black" />
            </span>
          ))}
        </div>
      </div>

      {/* SIDE A — WARM CREAM SECTION */}
      <section className="bg-[#FFF8E7] text-[#0E0E11] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Sticky Zine Card */}
            <div className="lg:col-span-5 bg-primary-400 rounded-2xl border-2 border-black shadow-[6px_6px_0_#000] p-7 sm:p-8 lg:sticky lg:top-24">
              <span className="comic-sticker bg-[#C9332B] text-white text-sm -rotate-2 mb-4">
                SIDE A · STUDIO
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-black leading-tight mb-3">
                Kenapa anak band &amp; kreator pilih SoundVille?
              </h2>
              <p className="text-black/80 font-medium text-sm leading-relaxed mb-6">
                Kami bikin sistem studio yang gak kaku. Dari latihan rutin, take vokal/podcast, sampai acara musik komunitas — semuanya transparan di satu web.
              </p>
              <Link
                to="/studios"
                className="inline-flex items-center gap-2 bg-black text-primary-400 font-bold text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0_#C9332B] hover:-translate-y-0.5 transition-all"
              >
                Cek Jadwal Kosong <FaArrowRight className="text-[10px]" />
              </Link>
            </div>

            {/* Right Tracklist Rows */}
            <div className="lg:col-span-7 space-y-4">
              {tracklist.map((item, idx) => (
                <ScrollAnimation key={item.track} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
                  <div className="group bg-[#16161B] border-2 border-black rounded-2xl p-6 shadow-[5px_5px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#C9332B] transition-all duration-150">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs font-bold text-zinc-400 group-hover:text-primary-400 transition-colors">
                        {item.track}
                      </span>
                      <span className={`comic-sticker text-xs py-0.5 px-2.5 ${item.tagColor}`}>
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ZINE POLAROID GALLERY — CHARCOAL INK SECTION */}
      <section id="studio" className="bg-[#16161B] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="comic-sticker bg-primary-400 text-black text-base -rotate-2 mb-3">
                INSIDE THE ROOM
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-comic-shadow">
                Intip Setup Kami
              </h2>
            </div>
            <Link to="/studios" className="btn-secondary px-5 py-2 text-xs">
              Lihat Daftar Ruangan &amp; Harga
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { img: '/drum-set.jpg', label: '01 · DRUMS', title: 'Set Drum Akustik', tilt: '-rotate-1', tag: 'bg-primary-400 text-black' },
              { img: '/guitar-set.jpg', label: '02 · STRINGS', title: 'Gitar & Bass Rig', tilt: 'rotate-1', tag: 'bg-[#FFF8E7] text-black' },
              { img: '/amps.jpg', label: '03 · AUDIO', title: 'Ampli & PA System', tilt: '-rotate-1', tag: 'bg-[#C9332B] text-white' },
            ].map((item, idx) => (
              <ScrollAnimation key={item.title} animation="scale-in" style={{ animationDelay: `${idx * 0.08}s` }}>
                <div
                  className={`group bg-[#FFF8E7] p-3 pb-4 rounded-2xl border-2 border-black shadow-[6px_6px_0_#000] transition-all duration-200 hover:rotate-0 hover:-translate-y-1 hover:shadow-[8px_8px_0_#F7CF28] ${item.tilt}`}
                >
                  <div className="relative overflow-hidden rounded-xl aspect-[4/4] border-2 border-black bg-[#0E0E11] mb-3">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className={`absolute top-3 left-3 comic-sticker text-xs ${item.tag}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <p className="font-display font-bold text-base text-black">{item.title}</p>
                    <span className="font-mono text-[10px] font-bold uppercase text-zinc-600">SoundVille</span>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* SIDE B — SOUNDVILLE YELLOW SECTION */}
      <section id="event" className="bg-primary-400 text-black border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div>
                <span className="comic-sticker bg-[#C9332B] text-white text-base -rotate-2 mb-3">
                  SIDE B · LIVE &amp; EO
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-black mb-5 leading-tight">
                  Bikin gigs &amp;<br />event musikmu pecah.
                </h2>
                <p className="text-black/80 font-medium text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                  Selain studio, tim EO SoundVille juga handle produksi event musik skala intim hingga menengah. Tinggal pilih paket atau alat yang kamu butuhin.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mb-9">
                  {[
                    'Gigs & Showcase',
                    'Live Akustik Cafe',
                    'Open Mic Night',
                    'Private Gathering',
                  ].map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0E0E11] border-2 border-black shadow-[3px_3px_0_#000] hover:-translate-y-0.5 transition-all"
                    >
                      <span className="w-6 h-6 rounded-lg bg-primary-400 text-black border-2 border-black flex items-center justify-center shrink-0 text-[10px]">
                        <FaCheck />
                      </span>
                      <span className="text-sm font-semibold text-white">{service}</span>
                    </div>
                  ))}
                </div>

              <Link to="/event-request" className="inline-flex items-center justify-center gap-2 bg-black hover:bg-[#1E1E24] text-primary-400 font-bold text-sm px-8 py-3.5 rounded-xl border-2 border-black shadow-[4px_4px_0_#C9332B] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all group">
                Request Event
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </Link>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-in-right">
              <div className="relative rounded-2xl overflow-hidden border-2 border-black bg-[#0E0E11] shadow-[8px_8px_0_#000] aspect-[4/3] flex items-end p-7 sm:p-9">
                <img
                  src="/studio-hero.jpg"
                  alt="Soundville Live Event"
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="relative z-10 max-w-md">
                  <span className="comic-sticker bg-primary-400 text-black text-sm rotate-1 mb-3">
                    CREW &amp; GEAR READY
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white text-comic-shadow mb-2">
                    Sound system, lighting, sampai MC.
                  </h3>
                  <p className="text-zinc-200 text-sm leading-relaxed">
                    Paket transparan dan fleksibel sesuai ukuran venue acaramu di Malang &amp; sekitarnya.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* POP ART CTA POSTER */}
      <section className="bg-[#0E0E11] pt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-20">
          <div className="relative overflow-hidden rounded-3xl bg-primary-400 text-black border-2 border-black shadow-[8px_8px_0_#000] p-10 sm:p-16 text-center">
          <span className="comic-sticker bg-[#C9332B] text-white text-base -rotate-3 mb-4">
            LET&apos;S JAM!
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Amankan jadwal mainmu hari ini.
          </h2>
          <p className="text-black/80 font-medium text-sm sm:text-base max-w-md mx-auto mb-8">
            Gak perlu login atau bikin akun. Pilih studio, kunci slot dengan DP Rp 20.000, langsung beres!
          </p>
          <Link
            to="/studios"
            className="inline-flex items-center justify-center gap-2 bg-black hover:bg-[#1E1E24] text-primary-400 font-bold text-base px-9 py-3.5 min-h-[48px] rounded-xl border-2 border-black shadow-[4px_4px_0_#C9332B] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#C9332B] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
          >
            Booking Sekarang
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
        </div>
      </section>

      {/* CONTACT & MAP — INK BLACK */}
      <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 border-t-2 border-white/10">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-10">
          <div className="card p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <span className="comic-sticker bg-[#FFF8E7] text-black text-sm -rotate-2 mb-3">FIND US</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-comic-shadow mb-6">
                Mampir ke Studio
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
                  <span className="w-10 h-10 rounded-xl bg-[#FFF8E7] text-black border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0">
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
                  <span className="w-10 h-10 rounded-xl bg-[#C9332B] text-white border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center shrink-0">
                    <FaClock className="text-sm" />
                  </span>
                  <div>
                    <p className="font-bold text-white text-sm">Jam Operasional</p>
                    <p className="text-zinc-400 text-sm mt-0.5">Buka setiap hari pukul 10:00 – 22:00 WIB</p>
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
              <span className="w-12 h-12 rounded-xl bg-[#C9332B] border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-xl text-white group-hover:rotate-6 transition-transform">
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
              <span className="w-12 h-12 rounded-xl bg-primary-400 border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center text-xl text-black group-hover:-rotate-6 transition-transform">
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
      <footer className="border-t-2 border-white/15 bg-[#0A0A0C] py-8 safe-bottom">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Soundville" className="h-14 w-auto object-contain" />
            <span>· Music Studio &amp; Creative Space</span>
          </div>
          <p className="font-mono text-[11px]">© 2026 Soundville Music Studio</p>
        </div>
      </footer>
    </div>
  )
}
