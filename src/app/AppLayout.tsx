import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Container } from '../components/Container'
import { cn } from '../lib/cn'
import { BarChart3, LayoutDashboard, Menu, Sparkles, Users, X } from 'lucide-react'
import { PageMotion } from '../components/PageMotion'
import { ThemeToggle } from '../components/ThemeToggle'
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/clients', label: 'Clients', icon: Users },
] as const

function getTitle(pathname: string) {
  const match = links.find((l) => (l.to === '/app' ? pathname === '/app' : pathname.startsWith(l.to)))
  return match?.label ?? 'App'
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 dark:bg-ink-900/70 dark:ring-white/10 dark:shadow-none">
      <div className="flex items-center gap-3 px-2 py-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 ring-1 ring-black/5 dark:bg-ink-800/60 dark:ring-white/10">
          <Sparkles className="h-5 w-5 text-blue-500" />
        </div>
        <div>
          <div className="text-sm font-semibold">Pulse</div>
          <div className="text-xs text-ink-600 dark:text-white/55">Proof-work app</div>
        </div>
      </div>

      <nav className="mt-4 grid gap-1">
        {links.map((l) => (
          <NavLink
            key={l.label}
            to={l.to}
            end={(l as any).end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-slate-100 hover:text-ink-900 dark:text-white/70 dark:hover:bg-ink-800/50 dark:hover:text-white',
                isActive &&
                  'bg-slate-100 text-ink-900 ring-1 ring-black/5 dark:bg-ink-800/60 dark:text-white dark:ring-white/12 dark:shadow-none',
              )
            }
          >
            <l.icon className="h-4 w-4" />
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-2xl bg-gradient-to-br from-slate-100 to-white p-4 ring-1 ring-black/5 dark:from-ink-800/40 dark:to-ink-900/60 dark:ring-white/10">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BarChart3 className="h-4 w-4 text-blue-500 dark:text-blue-200" /> Demo mode
        </div>
        <div className="mt-2 text-sm text-ink-600 dark:text-white/60">
          All data is mocked and stored locally so you can demo CRUD flows fast.
        </div>
      </div>
    </aside>
  )
}

function MobileSidebarToggle() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    // prevent background scroll while drawer is open
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-xl ring-1 ring-black/5 bg-white text-ink-700 hover:bg-slate-100 lg:hidden dark:bg-ink-900/70 dark:text-white/80 dark:ring-white/10 dark:hover:bg-ink-800/50"
        onClick={() => setOpen(true)}
        aria-label="Open sidebar"
      >
        <Menu className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-sm p-4"
              initial={{ x: -18, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -18, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Sidebar"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="text-sm font-semibold">Menu</div>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-ink-700 hover:bg-slate-200 dark:bg-ink-900/70 dark:text-white/70 dark:hover:bg-ink-800/50"
                  onClick={() => setOpen(false)}
                  aria-label="Close sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <Sidebar onNavigate={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function Header() {
  const location = useLocation()
  const title = useMemo(() => getTitle(location.pathname), [location.pathname])

  return (
    <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
      <div className="flex items-center gap-3">
        <MobileSidebarToggle />
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <div className="hidden text-xs text-ink-600 dark:text-white/55 sm:block">Vite + React + Tailwind + Motion</div>
      </div>
    </div>
  )
}

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-[#f6f7fb] text-ink-900 dark:bg-ink-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-500/15" />
      </div>

      <Container className="relative grid gap-6 py-6 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main>
          <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-ink-900/70 dark:ring-white/10 dark:shadow-none">
            <Header />
            <div className="p-5">
              <PageMotion>
                <Outlet />
              </PageMotion>
            </div>
          </div>
        </main>
      </Container>
    </div>
  )
}
