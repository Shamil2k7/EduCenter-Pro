import { useState } from 'react'
import TeacherLayout from '../../layouts/TeacherLayout'
import { TIMETABLE } from '../../data/dummy'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

const COLORS = {
  Mathematics: { bg: 'bg-brand-500', light: 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800', text: 'text-brand-700 dark:text-brand-300' },
  Physics:     { bg: 'bg-purple-500', light: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800', text: 'text-purple-700 dark:text-purple-300' },
  Chemistry:   { bg: 'bg-cyan-500',   light: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800',   text: 'text-cyan-700 dark:text-cyan-300' },
  Biology:     { bg: 'bg-emerald-500',light: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',text: 'text-emerald-700 dark:text-emerald-300' },
  English:     { bg: 'bg-amber-500',  light: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',  text: 'text-amber-700 dark:text-amber-300' },
}

export default function TeacherTimetable() {
  const [activeDay, setActiveDay] = useState('Monday')
  const [view, setView] = useState('daily')

  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Timetable</h1>
            <p className="text-slate-500 text-sm mt-1">Weekly class schedule</p>
          </div>
          <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
            {['daily','weekly'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${view === v ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {view === 'daily' ? (
          <>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {DAYS.map(d => (
                <button key={d} onClick={() => setActiveDay(d)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap flex-shrink-0 transition-all ${activeDay === d ? 'bg-brand-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-brand-300'}`}>
                  {d}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {(TIMETABLE[activeDay] || []).length === 0 ? (
                <div className="card p-10 text-center">
                  <p className="text-4xl mb-3">🎉</p>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">No classes today!</p>
                  <p className="text-sm text-slate-400 mt-1">Enjoy your day off.</p>
                </div>
              ) : (TIMETABLE[activeDay] || []).map((slot, i) => {
                const c = COLORS[slot.subject] || { light: 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600', text: 'text-slate-700 dark:text-slate-300' }
                return (
                  <div key={i} className={`border rounded-2xl p-4 ${c.light} animate-slide-up`} style={{ animationDelay: `${i * 80}ms` }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-12 ${c.bg || 'bg-slate-400'} rounded-full flex-shrink-0`} />
                        <div>
                          <p className={`font-display font-bold text-base ${c.text}`}>{slot.subject}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{slot.teacher}</p>
                          <p className="text-xs text-slate-400 mt-0.5">Room {slot.room}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-700 dark:text-slate-200">{slot.time}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {Number(slot.time.split(':')[0]) >= 10 && Number(slot.time.split(' - ')[1]?.split(':')[0]) <= 12 ? '2 hrs' : '1 hr'}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <div className="card p-5 overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700">
                  <th className="table-head py-3 pr-4 text-left w-28">Time</th>
                  {DAYS.map(d => <th key={d} className="table-head py-3 px-2 text-center">{d.slice(0,3)}</th>)}
                </tr>
              </thead>
              <tbody>
                {['8:00 - 9:00','9:00 - 10:00','10:30 - 11:30','11:30 - 12:30'].map(time => (
                  <tr key={time} className="border-b border-slate-50 dark:border-slate-700/50">
                    <td className="py-3 pr-4 text-xs text-slate-500 font-medium">{time}</td>
                    {DAYS.map(day => {
                      const slot = TIMETABLE[day]?.find(s => s.time === time)
                      const c = slot ? COLORS[slot.subject] : null
                      return (
                        <td key={day} className="py-2 px-1 text-center">
                          {slot ? (
                            <span className={`inline-block px-2 py-1.5 rounded-lg text-xs font-semibold border ${c?.light || 'bg-slate-50 border-slate-200'} ${c?.text || 'text-slate-600'}`}>
                              {slot.subject.split(' ')[0]}
                            </span>
                          ) : <span className="text-slate-200 dark:text-slate-700 text-xs">—</span>}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </TeacherLayout>
  )
}
