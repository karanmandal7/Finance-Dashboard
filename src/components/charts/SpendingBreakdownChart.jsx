import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import SectionCard from '../ui/SectionCard'

const COLORS = ['#6366f1', '#8b5cf6', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#14b8a6']

export default function SpendingBreakdownChart({ data }) {
  return (
    <SectionCard
      title="Spending Breakdown"
      subtitle="A quick look at expense concentration by category."
      className="h-full"
    >
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              innerRadius={62}
              outerRadius={100}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${entry.category}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`₹${Number(value).toLocaleString('en-IN')}`, name]}
              contentStyle={{
                borderRadius: 18,
                border: '1px solid rgba(148,163,184,0.22)',
                background: 'rgba(15, 23, 42, 0.96)',
                color: '#fff',
                boxShadow: '0 18px 50px -24px rgba(15, 23, 42, 0.8)',
              }}
              labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
            />
            <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  )
}
