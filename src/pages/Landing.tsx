import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Card } from '../components/Card'
import { PageMotion } from '../components/PageMotion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { ThemeToggle } from '../components/ThemeToggle'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Landing() {
  const glassCard = [
    'relative overflow-hidden',
    'bg-white/60 supports-[backdrop-filter]:bg-white/50 backdrop-blur-xl',
    'ring-1 ring-black/10 shadow-[0_10px_40px_rgba(2,6,23,0.10)]',
    'dark:bg-white/6 dark:ring-white/12 dark:shadow-none',
    'after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:content-["\"]',
    'after:bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(59,130,246,0.12),transparent_55%)]',
    'dark:after:bg-[radial-gradient(900px_circle_at_20%_0%,rgba(59,130,246,0.18),transparent_55%)]',
  ].join(' ')

  return (
    <PageMotion>
      <div className="relative min-h-dvh overflow-hidden bg-white text-ink-900 dark:bg-ink-950 dark:text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="absolute -bottom-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-fuchsia-500/12 blur-[110px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
        </div>

        <header className="relative">
          <Container className="flex items-center justify-between py-6">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-1 dark:ring-white/10">
                <Sparkles className="h-5 w-5 text-blue-500 dark:text-blue-300" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide">Pulse</div>
                <div className="text-xs text-ink-600 dark:text-white/60">SaaS Starter UI</div>
              </div>
            </div>

            <nav className="hidden items-center gap-8 text-sm text-ink-600 md:flex dark:text-white/70">
              <a className="hover:text-ink-900 dark:hover:text-white" href="#features">
                Features
              </a>
              <a className="hover:text-ink-900 dark:hover:text-white" href="#pricing">
                Pricing
              </a>
              <a className="hover:text-ink-900 dark:hover:text-white" href="#testimonials">
                Stories
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link to="/app">
                <Button size="sm" variant="secondary">
                  Open app <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Container>
        </header>

        <main className="relative">
          <Container>
            <section className="pt-14 md:pt-20">
              <motion.div initial="hidden" animate="show" className="max-w-3xl">
                <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-ink-600 ring-1 ring-black/5 dark:bg-ink-900/50 dark:text-white/70 dark:ring-1 dark:ring-white/10">
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/20 dark:text-blue-200 dark:ring-0">New</span>
                  Smooth UI, clean layout, production patterns.
                </motion.div>

                <motion.h1 variants={fadeUp} custom={1} className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
                  A sleek SaaS frontend
                  <span className="text-ink-700 dark:text-white/70"> built to get you hired.</span>
                </motion.h1>

                <motion.p variants={fadeUp} custom={2} className="mt-5 text-base leading-relaxed text-ink-700 md:text-lg dark:text-white/70">
                  Landing + dashboard + clients module, with motion design, empty states, loading states and polished components.
                  A real “proof-work” product you can demo in minutes.
                </motion.p>

                <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/app">
                    <Button size="lg">
                      Launch dashboard <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <a href="#pricing">
                    <Button size="lg" variant="secondary">
                      See pricing
                    </Button>
                  </a>
                </motion.div>

                <motion.div variants={fadeUp} custom={4} className="mt-10 grid gap-3 text-sm text-ink-600 sm:grid-cols-3 dark:text-white/60">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-300" /> Clean architecture
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-300" /> Framer Motion
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-300" /> Mock API + CRUD
                  </div>
                </motion.div>
              </motion.div>

              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Card className={['h-full', glassCard].join(' ')}>
                      <div className="text-sm font-semibold">{['Design system', 'Dashboard UI', 'Client workflows'][i]}</div>
                      <div className="mt-2 text-sm text-ink-700 dark:text-white/65">
                        {[
                          'Reusable components, typography, spacing, tasteful gradients and shadows.',
                          'KPI cards, charts, a table, and a clean responsive app shell.',
                          'Create/edit clients with validation, optimistic UI vibes and states.',
                        ][i]}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>

            <section id="features" className="py-20">
              <div className="flex items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="text-xs font-medium tracking-widest text-ink-600 dark:text-white/60">FEATURES</div>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Built like a modern SaaS</h2>
                  <p className="mt-3 text-ink-700 dark:text-white/65">
                    The goal is to show recruiters you can build real products: routing, components, state, data flows, and motion.
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {[
                  {
                    title: 'Smooth page transitions',
                    desc: 'Framer Motion based transitions that feel intentional, not gimmicky.',
                  },
                  {
                    title: 'Responsive app shell',
                    desc: 'Sidebar + top bar patterns that scale from mobile to desktop.',
                  },
                  {
                    title: 'Mock API + CRUD',
                    desc: 'A fast mock layer that still feels real, with loading & error states.',
                  },
                  {
                    title: 'Clean components',
                    desc: 'Buttons, cards, badges, empty states: reusable and consistent.',
                  },
                ].map((f) => (
                  <Card key={f.title} className={glassCard}>
                    <div className="text-sm font-semibold">{f.title}</div>
                    <div className="mt-2 text-sm text-ink-700 dark:text-white/65">{f.desc}</div>
                  </Card>
                ))}
              </div>
            </section>

            <section id="testimonials" className="pb-20">
              <div className="grid gap-5 md:grid-cols-3">
                {[
                  {
                    quote:
                      'This looks like something we’d ship internally. Great hierarchy, spacing, and motion.',
                    name: 'Hiring Manager',
                    role: 'SaaS Company',
                  },
                  {
                    quote:
                      'The UI is clean and fast. The client flow is exactly what we test for in take-homes.',
                    name: 'Lead Frontend Dev',
                    role: 'Startup',
                  },
                  {
                    quote: 'I can tell this person cares about details—states, a11y focus rings, layout.',
                    name: 'Product Designer',
                    role: 'Design Studio',
                  },
                ].map((t) => (
                  <Card key={t.name} className={glassCard}>
                    <div className="text-sm text-ink-700 dark:text-white/75">“{t.quote}”</div>
                    <div className="mt-5 text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-ink-600 dark:text-white/60">{t.role}</div>
                  </Card>
                ))}
              </div>
            </section>

            <section id="pricing" className="pb-20">
              <div className="grid gap-5 md:grid-cols-3">
                {[{
                  name: 'Starter',
                  price: '$0',
                  perks: ['Landing page', 'Dashboard', 'Mock API'],
                },
                {
                  name: 'Pro',
                  price: '$29',
                  perks: ['Clients CRUD', 'Animations', 'Dark UI system'],
                },
                {
                  name: 'Elite',
                  price: '$99',
                  perks: ['Polish states', 'Clean architecture', 'Ready for take-homes'],
                }].map((p, i) => {
                  const featured = i === 1

                  return (
                    <Card
                      key={p.name}
                      className={
                        [
                          // Glassmorphism base
                          'relative h-full overflow-hidden p-6',
                          'bg-white/60 supports-[backdrop-filter]:bg-white/50 backdrop-blur-xl',
                          'ring-1 ring-black/10 shadow-[0_10px_40px_rgba(2,6,23,0.10)]',
                          'dark:bg-white/6 dark:ring-white/12 dark:shadow-none',
                          // Subtle sheen + depth
                          'after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:content-["\"]',
                          'after:bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(59,130,246,0.12),transparent_55%)]',
                          'dark:after:bg-[radial-gradient(900px_circle_at_20%_0%,rgba(59,130,246,0.18),transparent_55%)]',
                          // Motion
                          'transition-transform duration-200 will-change-transform',
                          'hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(2,6,23,0.16)]',
                          featured &&
                            'ring-blue-500/25 shadow-glow dark:ring-blue-400/30',
                        ]
                          .filter(Boolean)
                          .join(' ')
                      }
                    >
                      {featured && (
                        <div className="absolute right-4 top-4 rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-medium text-blue-700 ring-1 ring-blue-200/60 backdrop-blur dark:bg-white/8 dark:text-blue-200 dark:ring-blue-400/25">
                          Most popular
                        </div>
                      )}

                      <div className="text-sm font-semibold">{p.name}</div>
                      <div className="mt-3 flex items-end gap-2">
                        <div className="text-3xl font-semibold">{p.price}</div>
                        <div className="pb-1 text-xs text-ink-600 dark:text-white/55">/month</div>
                      </div>

                      <div className="mt-5 grid gap-2 text-sm text-ink-700 dark:text-white/70">
                        {p.perks.map((perk) => (
                          <div key={perk} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-emerald-300" /> {perk}
                          </div>
                        ))}
                      </div>

                      <div className="mt-7">
                        <Link to="/app">
                          <Button className="w-full" variant={featured ? 'primary' : 'outline'}>
                            Try it
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </section>

            <footer className="pb-14 text-sm text-ink-600 dark:text-white/45">
              Built fast for proof-work: Vite + React + Tailwind + Framer Motion.
            </footer>
          </Container>
        </main>
      </div>
    </PageMotion>
  )
}
