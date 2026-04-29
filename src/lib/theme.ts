import { readJson, writeJson } from './storage'

export type Theme = 'dark' | 'light'

const KEY = 'proofwork:theme:v1'

export function getTheme(): Theme {
  return readJson<Theme>(KEY, 'dark')
}

export function setTheme(t: Theme) {
  writeJson(KEY, t)
  applyTheme(t)
}

export function applyTheme(t: Theme) {
  const root = document.documentElement
  root.dataset.theme = t
  // Also toggle Tailwind dark mode class so we can use `dark:` variants
  root.classList.toggle('dark', t === 'dark')
}
