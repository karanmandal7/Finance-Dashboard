import { Download, ShieldCheck, Sparkles } from 'lucide-react'
import RoleSwitcher from '../ui/RoleSwitcher'
import ThemeToggle from '../ui/ThemeToggle'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function Header({
  selectedRole,
  darkMode,
  onRoleChange,
  onThemeToggle,
  onExportCsv,
  onExportJson,
}) {
  return (
    <header className="relative overflow-hidden rounded-[2.25rem] border border-white/60 bg-white/80 p-5 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.5)] backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/75 sm:p-6 lg:p-7">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.10),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_28%)]" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge tone="blue">
              <Sparkles className="h-3.5 w-3.5" />
              Finance Dashboard
            </Badge>
            <Badge tone={selectedRole === 'admin' ? 'violet' : 'slate'}>
              <ShieldCheck className="h-3.5 w-3.5" />
              {selectedRole === 'admin' ? 'Admin mode' : 'Viewer mode'}
            </Badge>
          </div>

          <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]">
            Track money, transactions, and spending patterns in one place.
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
            Monitor your financial activity with real-time insights, interactive charts, and detailed transaction tracking.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              Seamless across devices  
            </span>
            <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              Lightweight data modeling
            </span>
            <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              Elegant user experience
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
          <RoleSwitcher value={selectedRole} onChange={onRoleChange} />
          <ThemeToggle darkMode={darkMode} onToggle={onThemeToggle} />
          <Button variant="secondary" onClick={onExportCsv}>
            <Download className="h-4 w-4" />
            CSV
          </Button>
          <Button variant="secondary" onClick={onExportJson}>
            <Download className="h-4 w-4" />
            JSON
          </Button>
        </div>
      </div>
    </header>
  )
}
