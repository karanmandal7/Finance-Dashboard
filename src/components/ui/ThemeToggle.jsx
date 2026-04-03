import { MoonStar, SunMedium } from 'lucide-react'

export default function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={darkMode}
      className={[
        'group inline-flex h-12 items-center gap-3 rounded-full border px-3 pr-4 shadow-sm transition-all duration-300',
        darkMode
          ? 'border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600 hover:bg-slate-800'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
      ].join(' ')}
    >
      <span
        className={[
          'relative flex h-8 w-14 items-center rounded-full p-1 transition-colors duration-300',
          darkMode ? 'bg-slate-700' : 'bg-slate-200',
        ].join(' ')}
      >
        <span
          className={[
            'flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300',
            darkMode ? 'translate-x-6' : 'translate-x-0',
          ].join(' ')}
        >
          {darkMode ? <MoonStar className="h-3.5 w-3.5 text-slate-700" /> : <SunMedium className="h-3.5 w-3.5 text-amber-500" />}
        </span>
      </span>
      <span className="text-sm font-semibold">{darkMode ? 'Dark' : 'Light'}</span>
    </button>
  )
}
