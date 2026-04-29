import { readJson, writeJson } from './storage'

export type Client = {
  id: string
  name: string
  email: string
  company: string
  status: 'Active' | 'At risk' | 'New'
  mrr: number
  createdAt: string
}

const KEY = 'proofwork:clients:v1'

const seed: Client[] = [
  {
    id: 'cl_1',
    name: 'Amina Yusuf',
    email: 'amina@zenpay.com',
    company: 'ZenPay',
    status: 'Active',
    mrr: 240,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
  {
    id: 'cl_2',
    name: 'David Chen',
    email: 'david@northpeak.io',
    company: 'NorthPeak',
    status: 'At risk',
    mrr: 90,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: 'cl_3',
    name: 'Kemi Ade',
    email: 'kemi@latticehq.co',
    company: 'LatticeHQ',
    status: 'New',
    mrr: 140,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
]

function ensureSeed() {
  const existing = readJson<Client[] | null>(KEY, null)
  if (!existing || existing.length === 0) writeJson(KEY, seed)
}

export function listClients(): Client[] {
  ensureSeed()
  return readJson<Client[]>(KEY, seed)
}

export function upsertClient(client: Client) {
  ensureSeed()
  const all = readJson<Client[]>(KEY, seed)
  const idx = all.findIndex((c) => c.id === client.id)
  const next = idx >= 0 ? all.map((c) => (c.id === client.id ? client : c)) : [client, ...all]
  writeJson(KEY, next)
}

export function deleteClient(id: string) {
  ensureSeed()
  const all = readJson<Client[]>(KEY, seed)
  writeJson(KEY, all.filter((c) => c.id !== id))
}
