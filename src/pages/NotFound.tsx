import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Container } from '../components/Container'

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-[#f6f7fb] text-ink-900 dark:bg-ink-950 dark:text-white">
      <Container className="flex min-h-dvh items-center justify-center py-16">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5 dark:bg-ink-900/70 dark:ring-white/10 dark:shadow-none">
          <div className="text-sm font-semibold">404</div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Page not found</h1>
          <p className="mt-3 text-ink-700 dark:text-white/70">The page you’re looking for doesn’t exist.</p>
          <div className="mt-6">
            <Link to="/">
              <Button variant="secondary">Back to home</Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
