import { useEffect, useMemo, useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Modal } from '../components/Modal'
import { apiDeleteClient, apiListClients, apiUpsertClient } from '../lib/api'
import type { Client } from '../lib/mockDb'
import { Badge } from '../components/Badge'
import { Plus, Search, Trash2 } from 'lucide-react'

function formatMoney(n: number) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

function statusTone(s: Client['status']): 'neutral' | 'good' | 'warn' {
  if (s === 'Active') return 'good'
  if (s === 'At risk') return 'warn'
  return 'neutral'
}

function emptyClient(): Client {
  return {
    id: `cl_${Math.random().toString(16).slice(2)}`,
    name: '',
    email: '',
    company: '',
    status: 'New',
    mrr: 99,
    createdAt: new Date().toISOString(),
  }
}

export default function Clients() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [clients, setClients] = useState<Client[]>([])

  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<Client>(emptyClient())
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    setError(null)
    const res = await apiListClients()
    if (!res.ok) {
      setError(res.message)
      setClients([])
    } else {
      setClients(res.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    void load()
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return clients
    return clients.filter((c) => [c.name, c.company, c.email, c.status].some((v) => v.toLowerCase().includes(q)))
  }, [clients, query])

  function openNew() {
    setDraft(emptyClient())
    setOpen(true)
  }

  function openEdit(c: Client) {
    setDraft(c)
    setOpen(true)
  }

  async function save() {
    if (!draft.name.trim()) return setError('Name is required.')
    if (!draft.email.includes('@')) return setError('Enter a valid email.')
    setSaving(true)
    const res = await apiUpsertClient(draft)
    setSaving(false)
    if (!res.ok) return setError(res.message)
    setOpen(false)
    await load()
  }

  async function remove(id: string) {
    const yes = confirm('Delete this client?')
    if (!yes) return
    const res = await apiDeleteClient(id)
    if (!res.ok) return setError(res.message)
    await load()
  }

  return (
    <div className="grid gap-5">
      <Card>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold">Clients</div>
            <div className="mt-1 text-sm text-ink-600 dark:text-white/55">
              A quick CRUD module with mock API + local storage.
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400 dark:text-white/40" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search clients…"
                className="pl-9 sm:w-72"
              />
            </div>
            <Button onClick={openNew}>
              <Plus className="h-4 w-4" /> New client
            </Button>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-0">
            {error}
          </div>
        )}

        {/* Desktop/table view */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl ring-1 ring-black/5 md:block dark:ring-white/10">
          <table className="min-w-[720px] w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-ink-600 dark:bg-ink-900/60 dark:text-white/55">
              <tr>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">MRR</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/10">
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-4 py-3">
                      <div className="h-4 w-40 rounded bg-black/5 dark:bg-ink-800/40" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-32 rounded bg-black/5 dark:bg-ink-800/40" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-6 w-20 rounded-full bg-black/5 dark:bg-ink-800/40" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-16 rounded bg-black/5 dark:bg-ink-800/40" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-8 w-24 rounded bg-black/5 dark:bg-ink-800/40" />
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td className="px-4 py-10 text-center text-ink-600 dark:text-white/55" colSpan={5}>
                    No clients found. Try another search, or create a new one.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-ink-800/40">
                    <td className="px-4 py-3">
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-ink-600 dark:text-white/50">{c.email}</div>
                    </td>
                    <td className="px-4 py-3 text-ink-700 dark:text-white/70">{c.company}</td>
                    <td className="px-4 py-3">
                      <Badge tone={statusTone(c.status)}>{c.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-ink-700 dark:text-white/70">{formatMoney(c.mrr)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" onClick={() => openEdit(c)}>
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => remove(c.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile/card list view */}
        <div className="mt-5 grid gap-3 md:hidden">
          {loading ? (
            [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl bg-white ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-white/10"
              />
            ))
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-sm text-ink-600 ring-1 ring-black/5 dark:bg-transparent dark:text-white/55 dark:ring-white/10">
              No clients found. Try another search, or create a new one.
            </div>
          ) : (
            filtered.map((c) => (
              <div key={c.id} className="rounded-2xl bg-white p-4 ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-ink-600 dark:text-white/50">{c.email}</div>
                    <div className="mt-2 text-sm text-ink-700 dark:text-white/70">{c.company}</div>
                  </div>
                  <Badge tone={statusTone(c.status)}>{c.status}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm text-ink-700 dark:text-white/70">{formatMoney(c.mrr)}</div>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={() => openEdit(c)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => remove(c.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <Modal open={open} title={draft.name ? `Edit client: ${draft.name}` : 'New client'} onClose={() => setOpen(false)}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <label className="text-xs text-ink-600 dark:text-white/60">Name</label>
            <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-ink-600 dark:text-white/60">Email</label>
            <Input value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-ink-600 dark:text-white/60">Company</label>
            <Input value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-ink-600 dark:text-white/60">Status</label>
            <select
              className="h-11 w-full rounded-xl bg-white px-3 text-sm text-ink-900 outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-blue-400/70 focus:ring-offset-2 focus:ring-offset-white dark:bg-ink-900/70 dark:text-white dark:ring-white/10 dark:focus:ring-offset-ink-950"
              value={draft.status}
              onChange={(e) => setDraft({ ...draft, status: e.target.value as Client['status'] })}
            >
              <option className="bg-white text-ink-900 dark:bg-ink-900 dark:text-white" value="New">
                New
              </option>
              <option className="bg-white text-ink-900 dark:bg-ink-900 dark:text-white" value="Active">
                Active
              </option>
              <option className="bg-white text-ink-900 dark:bg-ink-900 dark:text-white" value="At risk">
                At risk
              </option>
            </select>
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-ink-600 dark:text-white/60">MRR</label>
            <Input
              type="number"
              min={0}
              value={draft.mrr}
              onChange={(e) => setDraft({ ...draft, mrr: Number(e.target.value) })}
            />
          </div>

          <div className="mt-2 flex items-center justify-end gap-3">
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={save} disabled={saving}>
              {saving ? 'Saving…' : 'Save'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
