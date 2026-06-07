export default function StatCard({ icon, label, value, sub, gradient, delay = 0 }) {
  return (
    <div
      className="card p-5 flex items-center gap-4 animate-slide-up hover:shadow-md transition-shadow duration-300"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl flex-shrink-0 ${gradient}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-display font-bold text-slate-800 dark:text-white">{value}</p>
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
