Proofwork SaaS (Pulse)

Run locally:
1) cd proofwork-saas
2) npm install
3) npm run dev

Troubleshooting:
- If install is slow or blocked, try:
  npm config set registry https://registry.npmmirror.com
  npm cache verify
  npm install --no-fund --no-audit
- If peer dependency conflicts:
  npm install --legacy-peer-deps
- If port is in use:
  set PORT=5174 && npm run dev  (Windows)

Pages:
- /          Landing (hero, features, pricing)
- /dashboard Dashboard (KPIs + chart)
- /clients   Clients (mock API CRUD)
- /settings  Theme + placeholders

Tech: React + TS + Vite, Tailwind, Framer Motion, React Router, Recharts.
