import StudentLayout from '../../layouts/StudentLayout'
import { useApp } from '../../context/AppContext'
import Avatar from '../../components/common/Avatar'
import Badge from '../../components/common/Badge'
import { ATTENDANCE } from '../../data/dummy'
import { HiDownload, HiDocumentText, HiPhotograph, HiMail, HiPhone } from 'react-icons/hi'

export function StudentTeachers() {
  const { teachers } = useApp()
  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Our Teachers</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Meet your faculty members</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {teachers.map(t => (
            <div key={t.id} className="card p-5 hover:shadow-md transition-shadow text-center">
              <div className="flex justify-center mb-3">
                <Avatar name={t.name} size="xl" />
              </div>
              <h3 className="font-display font-bold text-slate-800 dark:text-white">{t.name}</h3>
              <p className="text-brand-600 dark:text-brand-400 text-sm font-medium mt-0.5">{t.subject}</p>
              <p className="text-xs text-slate-400 mt-1">{t.qualification}</p>
              <div className="flex justify-center mt-2">
                <Badge color={t.status === 'active' ? 'green' : 'gray'}>{t.status}</Badge>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 space-y-1.5">
                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <HiMail className="w-3.5 h-3.5" />{t.email}
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>⭐</span>{t.experience} experience
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StudentLayout>
  )
}

export function StudentMaterials() {
  const { materials } = useApp()
  const FILE_ICONS = {
    pdf: { icon: <HiDocumentText className="w-6 h-6" />, color: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400' },
    image: { icon: <HiPhotograph className="w-6 h-6" />, color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' },
    doc: { icon: <HiDocumentText className="w-6 h-6" />, color: 'bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' },
  }
  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Study Materials</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Notes, PDFs & resources from your teachers</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {materials.map(m => {
            const fi = FILE_ICONS[m.type] || FILE_ICONS.doc
            return (
              <div key={m.id} className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow group">
                <div className={`w-12 h-12 ${fi.color} rounded-xl flex items-center justify-center flex-shrink-0`}>{fi.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-white text-sm truncate">{m.title}</p>
                  <p className="text-xs text-brand-600 dark:text-brand-400 mt-0.5">{m.subject}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                    <span>{m.size}</span>
                    <span>{m.uploadedBy.split(' ').slice(-1)[0]}</span>
                    <span>{m.date}</span>
                  </div>
                </div>
                <button className="p-2 bg-brand-50 dark:bg-brand-900/20 hover:bg-brand-100 dark:hover:bg-brand-900/40 rounded-xl transition-colors flex-shrink-0">
                  <HiDownload className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </StudentLayout>
  )
}

export function StudentAttendance() {
  const present = ATTENDANCE.filter(a => a.status === 'present').length
  const total = ATTENDANCE.length
  const pct = Math.round((present / total) * 100)

  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Attendance</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track your attendance record</p>
        </div>

        {/* Summary */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white">Overall Attendance</h3>
            <Badge color={pct >= 90 ? 'green' : pct >= 75 ? 'yellow' : 'red'}>{pct >= 90 ? 'Excellent' : pct >= 75 ? 'Good' : 'Low'}</Badge>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <path d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" fill="none"
                  stroke={pct >= 90 ? '#10b981' : pct >= 75 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="3" strokeDasharray={`${pct} 100`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display font-bold text-xl text-slate-800 dark:text-white">{pct}%</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 flex-1">
              {[
                { label: 'Present', value: present, color: 'text-emerald-600' },
                { label: 'Absent', value: total - present, color: 'text-red-500' },
                { label: 'Total Days', value: total, color: 'text-brand-600' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-700 ${pct >= 90 ? 'bg-emerald-500' : pct >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-slate-400 mt-1">Minimum required: 75%</p>
          </div>
        </div>

        {/* History */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Attendance History</h3>
          <div className="space-y-2">
            {[...ATTENDANCE].reverse().map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${a.status === 'present' ? 'bg-emerald-500' : 'bg-red-400'}`} />
                  <span className="text-sm text-slate-700 dark:text-slate-300">{new Date(a.date).toLocaleDateString('en-IN', { weekday:'short', month:'short', day:'numeric' })}</span>
                </div>
                <Badge color={a.status === 'present' ? 'green' : 'red'}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}
