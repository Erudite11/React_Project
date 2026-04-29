import { Card } from '../components/Card'
import { Badge } from '../components/Badge'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const revenue = [
  { day: 'Mon', value: 420 },
  { day: 'Tue', value: 460 },
  { day: 'Wed', value: 410 },
  { day: 'Thu', value: 520 },
  { day: 'Fri', value: 680 },
  { day: 'Sat', value: 640 },
  { day: 'Sun', value: 720 },
]

const rows = [
  { name: 'ZenPay', status: 'Active', mrr: 240, lastSeen: '2h ago' },
  { name: 'NorthPeak', status: 'At risk', mrr: 90, lastSeen: '3d ago' },
  { name: 'LatticeHQ', status: 'New', mrr: 140, lastSeen: '1d ago' },
  { name: 'Aster Labs', status: 'Active', mrr: 310, lastSeen: '6h ago' },
]

export default function Dashboard() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <div className="text-xs text-ink-600 dark:text-white/55">Monthly recurring revenue</div>
          <div className="mt-2 text-2xl font-semibold">$12,480</div>
          <div className="mt-3">
            <Badge tone="good">+14% WoW</Badge>
          </div>
        </Card>
        <Card>
          <div className="text-xs text-ink-600 dark:text-white/55">Active clients</div>
          <div className="mt-2 text-2xl font-semibold">38</div>
          <div className="mt-3">
            <Badge tone="neutral">+3 new</Badge>
          </div>
        </Card>
        <Card>
          <div className="text-xs text-ink-600 dark:text-white/55">Churn risk</div>
          <div className="mt-2 text-2xl font-semibold">2 accounts</div>
          <div className="mt-3">
            <Badge tone="warn">Needs attention</Badge>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Revenue trend</div>
              <div className="mt-1 text-sm text-ink-600 dark:text-white/55">Last 7 days</div>
            </div>
            <Badge tone="good">Healthy</Badge>
          </div>

          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ left: -12, right: 10, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--chart-axis)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={26}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--tooltip-bg)',
                    border: '1px solid var(--tooltip-border)',
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: 'var(--tooltip-label)' }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  fill="url(#fillBlue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="text-sm font-semibold">Highlights</div>
          <div className="mt-3 grid gap-3 text-sm text-ink-700 dark:text-white/65">
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-white/10">
              Fast route transitions + consistent components.
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-white/10">
              Mock API &amp; CRUD module demonstrates real workflows.
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-black/5 dark:bg-ink-900/60 dark:ring-white/10">
              Clean typography + spacing: \u201cSaaS-ready\u201d.
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Accounts</div>
            <div className="mt-1 text-sm text-ink-600 dark:text-white/55">Recent activity</div>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-black/5 dark:ring-white/10">
          <table className="min-w-[560px] w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-ink-600 dark:bg-ink-900/60 dark:text-white/55">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">MRR</th>
                <th className="px-4 py-3 font-medium">Last seen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/10">
              {rows.map((r) => (
                <tr key={r.name} className="hover:bg-slate-50 dark:hover:bg-ink-800/40">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-ink-700 dark:text-white/70">{r.status}</td>
                  <td className="px-4 py-3 text-ink-700 dark:text-white/70">${r.mrr}</td>
                  <td className="px-4 py-3 text-ink-600 dark:text-white/55">{r.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
