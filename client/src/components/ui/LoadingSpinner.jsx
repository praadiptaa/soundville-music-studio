export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizes = { sm: 'h-5 w-5', md: 'h-9 w-9', lg: 'h-14 w-14' }
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className={`animate-spin rounded-full border-2 border-white/10 border-t-primary-400 ${sizes[size]}`} />
      {text && <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">{text}</p>}
    </div>
  )
}
