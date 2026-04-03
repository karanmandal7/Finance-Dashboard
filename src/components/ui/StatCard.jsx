export default function StatCard({ icon: Icon, label, value, hint, tone = 'blue' }) {
  const toneMap = {
    blue: 'from-blue-500/20 to-cyan-500/10 text-blue-600 dark:text-blue-300',
    green: 'from-emerald-500/20 to-green-500/10 text-emerald-600 dark:text-emerald-300',
    red: 'from-rose-500/20 to-red-500/10 text-rose-600 dark:text-rose-300',
    violet: 'from-violet-500/20 to-purple-500/10 text-violet-600 dark:text-violet-300',
  }

  return (
    <article
      className={[
        'group rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-35px_rgba(15,23,42,0.45)]',
        'dark:border-slate-800/80 dark:bg-slate-900/80',
      ].join(' ')}
    >
      <div className="mb-4 flex items-center justify-between">
        <div
          className={[
            'inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 ring-inset',
            toneMap[tone],
          ].join(' ')}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          Metric
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-[1.75rem]">
        {value}
      </h3>
      {hint ? <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{hint}</p> : null}
    </article>
  )
}
