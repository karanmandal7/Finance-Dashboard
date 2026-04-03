import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import SectionCard from '../ui/SectionCard'

export default function BalanceTrendChart({ data }) {
  return (
    <SectionCard
      title="Balance Trend"
      subtitle="Monthly view of income, expenses, and overall balance."
      className="h-full"
    >
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.26} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.30} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.20)" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
            <Tooltip
              contentStyle={{
                borderRadius: 18,
                border: '1px solid rgba(148,163,184,0.22)',
                background: 'rgba(15, 23, 42, 0.96)',
                color: '#fff',
                boxShadow: '0 18px 50px -24px rgba(15, 23, 42, 0.8)',
              }}
              formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, '']}
              labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
            />
            <Area type="monotone" dataKey="income" stroke="#10b981" fill="url(#incomeFill)" strokeWidth={2.5} />
            <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="url(#expenseFill)" strokeWidth={2.5} />
            <Area type="monotone" dataKey="balance" stroke="#6366f1" fill="url(#balanceFill)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  )
}
