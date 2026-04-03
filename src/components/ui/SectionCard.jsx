export default function SectionCard({ title, subtitle, children, className = '', action = null }) {
  return (
    <section
      className={[
        'rounded-[2rem] border border-white/60 bg-white/85 p-5 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl',
        'dark:border-slate-800/80 dark:bg-slate-900/75',
        className,
      ].join(' ')}
    >
      {(title || subtitle || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-xl">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
