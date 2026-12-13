import { useState, useEffect } from 'react'
import CalendarSchedule from './CalendarSchedule'
import { bookingService } from '../../services'
import { FaClock } from 'react-icons/fa'

const TIME_SLOTS = [
  '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
  '19:00', '20:00', '21:00', '22:00',
]

/**
 * Picker tanggal & jam reschedule yang terhubung ke kalender jadwal booking.
 * Menandai slot yang sudah terpesan (kecuali booking yang sedang di-reschedule).
 */
export default function ReschedulePicker({
  studioId,
  excludeBookingId,
  tanggal,
  jamMulai,
  jamSelesai,
  onChange,
}) {
  const [bookedSlots, setBookedSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  useEffect(() => {
    if (!studioId || !tanggal) {
      setBookedSlots([])
      return
    }
    setLoadingSlots(true)
    bookingService.getSchedule(studioId, tanggal)
      .then(({ data }) => {
        const rows = (data?.data || []).filter(
          (b) => String(b.id_booking) !== String(excludeBookingId)
        )
        setBookedSlots(rows)
      })
      .catch(() => setBookedSlots([]))
      .finally(() => setLoadingSlots(false))
  }, [studioId, tanggal, excludeBookingId])

  const isSlotBooked = (slot) =>
    bookedSlots.some((b) => {
      const bStart = String(b.jam_mulai || '').substring(0, 5)
      const bEnd = String(b.jam_selesai || '').substring(0, 5)
      return slot >= bStart && slot < bEnd
    })

  return (
    <div className="space-y-4">
      {/* Kalender Jadwal Interaktif */}
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
          1. Pilih Tanggal Baru
        </p>
        <div className="rounded-xl overflow-hidden border border-white/10">
          <CalendarSchedule
            studioId={studioId}
            selectedDate={tanggal}
            onDateSelect={(newDate) => onChange({ tanggal: newDate, jam_mulai: jamMulai, jam_selesai: jamSelesai })}
          />
        </div>
      </div>

      {/* Pilihan Jam */}
      <div className="space-y-2.5">
        <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
          2. Pilih Jam Baru {tanggal ? `(${tanggal})` : ''}
        </p>

        {tanggal && (
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
            {loadingSlots ? (
              <p className="text-zinc-500">Memuat jadwal terisi...</p>
            ) : bookedSlots.length === 0 ? (
              <p className="text-emerald-400 font-medium">Semua jam tersedia pada tanggal ini.</p>
            ) : (
              <div className="space-y-1">
                <p className="text-primary-400 font-semibold mb-1">Sudah Terpesan:</p>
                <div className="flex flex-wrap gap-1.5">
                  {bookedSlots.map((b) => (
                    <span
                      key={b.id_booking}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C9332B]/20 border border-[#C9332B]/40 text-[#ff8e88] font-mono text-[11px]"
                    >
                      <FaClock className="text-[9px]" />
                      {String(b.jam_mulai).substring(0, 5)}–{String(b.jam_selesai).substring(0, 5)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1">Jam Mulai *</label>
            <select
              required
              value={jamMulai}
              onChange={(e) => onChange({ tanggal, jam_mulai: e.target.value, jam_selesai: jamSelesai })}
              className="input-field"
            >
              <option value="">-- Pilih --</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot} disabled={isSlotBooked(slot)}>
                  {slot} {isSlotBooked(slot) ? '(Terpesan)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1">Jam Selesai *</label>
            <select
              required
              value={jamSelesai}
              onChange={(e) => onChange({ tanggal, jam_mulai: jamMulai, jam_selesai: e.target.value })}
              className="input-field"
            >
              <option value="">-- Pilih --</option>
              {TIME_SLOTS.filter((s) => !jamMulai || s > jamMulai).map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
