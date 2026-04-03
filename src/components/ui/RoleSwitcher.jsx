const options = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'admin', label: 'Admin' },
]

export default function RoleSwitcher({ value, onChange }) {
  return (
    <div className="inline-flex items-center rounded-full border border-slate-200/80 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <span className="hidden px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 sm:inline">
        Role
      </span>
      <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-950/60">
        {options.map((option) => {
          const active = value === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200',
                active
                  ? 'bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
              ].join(' ')}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
