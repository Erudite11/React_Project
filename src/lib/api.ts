import { mockDelay } from './mockDelay'
import { deleteClient, listClients, type Client, upsertClient } from './mockDb'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; message: string }

export async function apiListClients(): Promise<ApiResult<Client[]>> {
  await mockDelay()
  try {
    return { ok: true, data: listClients() }
  } catch {
    return { ok: false, message: 'Failed to load clients.' }
  }
}

export async function apiUpsertClient(client: Client): Promise<ApiResult<Client>> {
  await mockDelay(550)
  try {
    upsertClient(client)
    return { ok: true, data: client }
  } catch {
    return { ok: false, message: 'Failed to save client.' }
  }
}

export async function apiDeleteClient(id: string): Promise<ApiResult<{ id: string }>> {
  await mockDelay(450)
  try {
    deleteClient(id)
    return { ok: true, data: { id } }
  } catch {
    return { ok: false, message: 'Failed to delete client.' }
  }
}
