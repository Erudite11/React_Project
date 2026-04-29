import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-ink-950',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        size === 'sm' && 'h-9 px-3 text-sm',
        size === 'md' && 'h-11 px-4 text-sm',
        size === 'lg' && 'h-12 px-5 text-base',
        // Primary
        variant === 'primary' &&
          'bg-blue-600 text-white hover:bg-blue-500 active:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-400 dark:active:bg-blue-500 shadow',
        // Secondary
        variant === 'secondary' &&
          [
            // Light
            'bg-slate-100 text-ink-900 hover:bg-slate-200 active:bg-slate-100',
            'shadow-sm ring-1 ring-black/5',
            // Dark (use a darker surface instead of a light pill)
            'dark:bg-ink-900/60 dark:text-white/85 dark:hover:bg-ink-800/70 dark:active:bg-ink-900/60',
            'dark:ring-1 dark:ring-white/10 dark:shadow-none',
          ].join(' '),
        // Outline (great for dark-mode pricing CTAs)
        variant === 'outline' &&
          [
            // Light
            'bg-white text-ink-900 ring-1 ring-black/10 shadow-sm',
            'hover:bg-slate-50 active:bg-slate-100',
            // Dark
            'dark:bg-ink-900/70 dark:text-white/85 dark:ring-1 dark:ring-white/14 dark:shadow-none',
            'dark:hover:bg-ink-800/50 dark:active:bg-ink-800/60',
          ].join(' '),
        // Ghost
        variant === 'ghost' &&
          [
            'bg-transparent',
            'text-ink-700 hover:bg-slate-100 active:bg-slate-200',
            'dark:text-white/80 dark:hover:bg-ink-800/40 dark:active:bg-ink-800/50',
          ].join(' '),
        className,
      )}
    />
  )
}
