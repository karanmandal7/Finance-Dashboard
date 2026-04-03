import { TrendingDown, TrendingUp, WalletCards, Landmark } from 'lucide-react'
import SectionCard from '../ui/SectionCard'
import StatCard from '../ui/StatCard'
import Badge from '../ui/Badge'
import { formatCurrency } from '../../utils/formatters'
import { formatMonthlyComparisonLabel } from '../../utils/calculations'

export default function InsightsPanel({ insights }) {
  const { highest, comparison, usefulObservation } = insights

  return (
    <SectionCard title="Insights" subtitle="A few quick observations derived from the transaction data.">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={WalletCards}
          label="Highest spending category"
          value={highest ? highest.category : 'N/A'}
          hint={highest ? `${formatCurrency(highest.amount)} spent` : 'No expense data available'}
          tone="violet"
        />
        <StatCard
          icon={comparison?.change >= 0 ? TrendingUp : TrendingDown}
          label="Monthly comparison"
          value={comparison?.current ? formatMonthlyComparisonLabel(comparison.change) : 'N/A'}
          hint={comparison?.current ? `Latest month: ${comparison.current.month}` : 'Not enough months to compare'}
          tone={comparison?.change >= 0 ? 'green' : 'red'}
        />
        <StatCard
          icon={Landmark}
          label="Useful observation"
          value="Health check"
          hint={usefulObservation}
          tone="blue"
        />
      </div>

      <div className="mt-5 rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <Badge tone="blue">Summary note</Badge>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          The dashboard is designed to surface the biggest spending bucket, show month-over-month change,
          and keep the interface easy to understand for both Viewer and Admin roles.
        </p>
      </div>
    </SectionCard>
  )
}
