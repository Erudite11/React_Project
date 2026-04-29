import { cn } from '../lib/cn'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'h-11 w-full rounded-xl px-3 text-sm outline-none',
        // Light
        'bg-white text-ink-900 placeholder:text-ink-400 ring-1 ring-black/10 focus:ring-2 focus:ring-blue-400/70 focus:ring-offset-2 focus:ring-offset-white',
        // Dark
        'dark:bg-ink-900/70 dark:text-white dark:placeholder:text-white/40 dark:ring-1 dark:ring-white/10 dark:shadow-none dark:focus:ring-offset-ink-950',
        className,
      )}
    />
  )
}
