import { useState } from 'react'
import StudentLayout from '../../layouts/StudentLayout'
import { TIMETABLE } from '../../data/dummy'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const COLORS = {
  Mathematics: { card: 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800', bar: 'bg-brand-500', text: 'text-brand-700 dark:text-brand-300', badge: 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300' },
  Physics:     { card: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800', bar: 'bg-purple-500', text: 'text-purple-700 dark:text-purple-300', badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
  Chemistry:   { card: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800',   bar: 'bg-cyan-500',   text: 'text-cyan-700 dark:text-cyan-300',   badge: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300' },
  Biology:     { card: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800', bar: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-300', badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  English:     { card: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',  bar: 'bg-amber-500',  text: 'text-amber-700 dark:text-amber-300',  badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
}
const DEFAULT = { card: 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600', bar: 'bg-slate-400', text: 'text-slate-700 dark:text-slate-300', badge: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' }

export default function StudentTimetable() {
  const todayIdx = new Date().getDay()
  const todayName = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][todayIdx]
  const initDay = DAYS.includes(todayName) ? todayName : 'Monday'
  const [activeDay, setActiveDay] = useState(initDay)

  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Timetable</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Daily & weekly class schedule</p>
        </div>

        {/* Day Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {DAYS.map(d => (
            <button key={d} onClick={() => setActiveDay(d)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap flex-shrink-0 transition-all ${activeDay === d ? 'bg-brand-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'} ${d === todayName ? 'ring-2 ring-brand-400 ring-offset-1' : ''}`}>
              {d.slice(0,3)}
              {d === todayName && <span className="ml-1 text-[10px] font-bold">TODAY</span>}
            </button>
          ))}
        </div>

        {/* Classes */}
        <div className="space-y-3">
          {(TIMETABLE[activeDay] || []).length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-4xl mb-3">🌟</p>
              <p className="font-semibold text-slate-700 dark:text-slate-300">No classes scheduled!</p>
              <p className="text-sm text-slate-400 mt-1">Enjoy your free day.</p>
            </div>
          ) : (TIMETABLE[activeDay] || []).map((slot, i) => {
            const c = COLORS[slot.subject] || DEFAULT
            return (
              <div key={i} className={`border rounded-2xl p-4 ${c.card} animate-slide-up`} style={{ animationDelay: `${i * 70}ms` }}>
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-14 ${c.bar} rounded-full flex-shrink-0`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className={`font-display font-bold ${c.text}`}>{slot.subject}</p>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.badge}`}>{slot.room}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{slot.teacher}</p>
                    <p className="text-xs text-slate-400 mt-1">⏰ {slot.time}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary Card */}
        <div className="card p-4 bg-gradient-to-r from-brand-50 to-purple-50 dark:from-brand-900/20 dark:to-purple-900/20 border-brand-100 dark:border-brand-800">
          <h3 className="font-display font-semibold text-slate-700 dark:text-slate-200 mb-3 text-sm">This Week at a Glance</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Total Classes/Week', value: Object.values(TIMETABLE).flat().length },
              { label: 'Subjects', value: 5 },
              { label: 'Today\'s Classes', value: (TIMETABLE[activeDay] || []).length },
            ].map(s => (
              <div key={s.label} className="bg-white dark:bg-slate-700/50 rounded-xl p-3">
                <p className="font-display font-bold text-xl text-brand-600 dark:text-brand-400">{s.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}
