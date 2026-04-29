import { cn } from '../lib/cn'

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-2xl p-5',
        // Light
        'bg-white shadow-sm ring-1 ring-black/5',
        // Dark
        'dark:bg-ink-900/70 dark:ring-1 dark:ring-white/10 dark:shadow-none',
        className,
      )}
    />
  )
}
