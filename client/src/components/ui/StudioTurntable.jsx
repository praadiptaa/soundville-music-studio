import { useState, useRef } from 'react'
import { FaPlay, FaPause, FaVolumeUp } from 'react-icons/fa'

const DECK_MODES = [
  { id: 'rec',   label: '01 · RECORDING', bpm: '118 BPM', note: 'Warm Analog Chain', freq: 220 },
  { id: 'band',  label: '02 · REHEARSAL', bpm: '132 BPM', note: 'Full Backline Rig', freq: 277.18 },
  { id: 'event', label: '03 · LIVE GIGS', bpm: '124 BPM', note: 'PA & Stage Crew', freq: 329.63 },
]

const PADS = [
  { id: 'kick',  word: 'BOOM!', sub: 'Kick 808',  color: 'bg-primary-400 text-black', freq: 85,   type: 'kick' },
  { id: 'snare', word: 'SNAP!', sub: 'Snare',     color: 'bg-[#FFF8E7] text-black',   freq: 240,  type: 'snare' },
  { id: 'chord', word: 'RIFF!', sub: 'Power Ch.', color: 'bg-[#C9332B] text-white',   freq: 196,  type: 'chord' },
  { id: 'spark', word: 'JAM!',  sub: 'Bell Hit',  color: 'bg-[#1E1E24] text-primary-400', freq: 587, type: 'bell' },
]

/**
 * Interactive Vinyl Turntable + 4-Pad Beat Sampler (Comic × Music Studio Deck)
 */
export default function StudioTurntable() {
  const [spinning, setSpinning] = useState(true)
  const [modeIdx, setModeIdx] = useState(0)
  const [burst, setBurst] = useState(null)
  const ctxRef = useRef(null)

  const getCtx = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!ctxRef.current) ctxRef.current = new AudioCtx()
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {})
    }
    return ctxRef.current
  }

  const playTone = (pad) => {
    try {
      const ctx = getCtx()
      if (!ctx) return
      const now = ctx.currentTime

      if (pad.type === 'kick') {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(140, now)
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.18)
        gain.gain.setValueAtTime(0.4, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
        osc.connect(gain); gain.connect(ctx.destination)
        osc.start(now); osc.stop(now + 0.25)
      } else if (pad.type === 'snare') {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(260, now)
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.12)
        gain.gain.setValueAtTime(0.28, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)
        osc.connect(gain); gain.connect(ctx.destination)
        osc.start(now); osc.stop(now + 0.14)
      } else if (pad.type === 'chord') {
        [196, 293.66, 392].forEach((f) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = 'sawtooth'
          osc.frequency.setValueAtTime(f, now)
          gain.gain.setValueAtTime(0.07, now)
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
          osc.connect(gain); gain.connect(ctx.destination)
          osc.start(now); osc.stop(now + 0.35)
        })
      } else {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(pad.freq, now)
        osc.frequency.setValueAtTime(pad.freq * 1.25, now + 0.08)
        gain.gain.setValueAtTime(0.22, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32)
        osc.connect(gain); gain.connect(ctx.destination)
        osc.start(now); osc.stop(now + 0.32)
      }
    } catch {
      // Ignore Web Audio blocks
    }
  }

  const handlePadTap = (pad) => {
    playTone(pad)
    setBurst({ id: pad.id, word: pad.word, key: Date.now() })
  }

  const handleModeSwitch = (idx) => {
    setModeIdx(idx)
    setSpinning(true)
    playTone({ type: 'bell', freq: DECK_MODES[idx].freq })
  }

  const activeMode = DECK_MODES[modeIdx]

  return (
    <div className="relative bg-[#16161B] border-2 border-white/25 rounded-3xl p-5 sm:p-6 shadow-[8px_8px_0_#000] select-none">
      {/* Top Deck Bar */}
      <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C9332B] border border-black" />
          <span className="w-2.5 h-2.5 rounded-full bg-primary-400 border border-black" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
            SV-MK4 DECK
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-md bg-primary-400 text-black font-mono text-[10px] font-bold border border-black shadow-[2px_2px_0_#000]">
          {activeMode.bpm}
        </span>
      </div>

      {/* Vinyl + Tonearm */}
      <div className="relative flex items-center justify-center py-2 mb-5">
        <button
          type="button"
          onClick={() => setSpinning(s => !s)}
          aria-label={spinning ? 'Pause Turntable' : 'Spin Turntable'}
          className="relative group cursor-pointer focus:outline-none"
        >
          {/* Disc */}
          <div
            className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full vinyl-grooves border-4 border-black shadow-[0_8px_24px_rgba(0,0,0,0.7)] flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.02] ${
              spinning ? 'vinyl-spin' : 'vinyl-spin-paused'
            }`}
          >
            {/* Inner Gold Ring */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary-400 border-2 border-black flex items-center justify-center p-2 shadow-inner">
              <img src="/logo.png" alt="SoundVille Vinyl" className="w-full h-full object-contain" />
            </div>
            {/* Spindle Hole */}
            <span className="absolute w-3 h-3 rounded-full bg-[#0E0E11] border border-black" />
          </div>

          {/* Play/Pause badge */}
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8E7] text-black font-mono text-[10px] font-bold border-2 border-black shadow-[2px_2px_0_#000]">
            {spinning ? <FaPause className="text-[9px]" /> : <FaPlay className="text-[9px]" />}
            {spinning ? 'SPINNING' : 'PAUSED'}
          </span>
        </button>

        {/* Comic Tonearm */}
        <div
          className={`hidden sm:block absolute right-4 top-3 origin-top-right transition-transform duration-500 ease-out pointer-events-none ${
            spinning ? 'rotate-[22deg]' : 'rotate-[4deg]'
          }`}
        >
          <div className="w-7 h-7 rounded-full bg-[#FFF8E7] border-2 border-black shadow-[2px_2px_0_#000]" />
          <div className="w-1.5 h-28 bg-zinc-300 border border-black mx-auto -mt-1 rounded-full" />
          <div className="w-4 h-6 bg-[#C9332B] border-2 border-black mx-auto -mt-1 rounded-sm" />
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#0E0E11] p-1.5 rounded-xl border-2 border-white/10 mb-4">
        {DECK_MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => handleModeSwitch(idx)}
            className={`py-1.5 px-1 rounded-lg font-mono text-[10px] font-bold transition-all truncate ${
              modeIdx === idx
                ? 'bg-primary-400 text-black border border-black shadow-[2px_2px_0_#000]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {m.label.split(' · ')[1]}
          </button>
        ))}
      </div>

      {/* Interactive 4-Pad Beat Sampler */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-400">
          <span className="flex items-center gap-1.5">
            <FaVolumeUp className="text-primary-400" /> Tap Pads to Jam
          </span>
          <span className="text-zinc-500">{activeMode.note}</span>
        </div>

        <div className="grid grid-cols-4 gap-2 relative">
          {PADS.map((pad) => (
            <div key={pad.id} className="relative">
              {burst?.id === pad.id && (
                <span
                  key={burst.key}
                  className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-20 font-comic text-base px-2 py-0.5 rounded bg-primary-400 text-black border-2 border-black shadow-[2px_2px_0_#000] animate-pad-burst whitespace-nowrap"
                >
                  {burst.word}
                </span>
              )}
              <button
                type="button"
                onClick={() => handlePadTap(pad)}
                className={`w-full py-2.5 px-1 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex flex-col items-center justify-center ${pad.color}`}
              >
                <span className="font-comic text-sm tracking-wider leading-none">{pad.word}</span>
                <span className="font-mono text-[9px] opacity-75 mt-1 leading-none">{pad.sub}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
