import { cn } from '../lib/cn'

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode
  tone?: 'neutral' | 'good' | 'warn'
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        // Light + dark share a subtle border for definition
        'ring-1 ring-black/5 dark:ring-white/10',
        tone === 'neutral' && 'bg-slate-100 text-ink-700 dark:bg-ink-900/70 dark:text-white/80',
        tone === 'good' &&
          'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-400/15 dark:text-emerald-200 dark:ring-emerald-400/20',
        tone === 'warn' &&
          'bg-amber-50 text-amber-800 ring-amber-200/70 dark:bg-amber-400/15 dark:text-amber-200 dark:ring-amber-400/20',
      )}
    >
      {children}
    </span>
  )
}
