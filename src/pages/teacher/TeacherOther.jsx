import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'
import TeacherLayout from '../../layouts/TeacherLayout'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'

export function TeacherStudents() {
  const { students } = useApp()
  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Students</h1>
          <p className="text-slate-500 text-sm mt-1">Students assigned to your classes</p>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100 dark:border-slate-700">
                {['Student','Roll No','Course','Batch','Attendance','Fee Status'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={s.name} size="sm" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{s.name}</p>
                          <p className="text-xs text-slate-400">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500">{s.rollNo}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{s.course}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 max-w-[120px] truncate">{s.batch}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-600 rounded-full">
                          <div className={`h-full rounded-full ${s.attendance >= 90 ? 'bg-emerald-500' : s.attendance >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${s.attendance}%` }} />
                        </div>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{s.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge color={s.feeStatus === 'paid' ? 'green' : 'yellow'}>{s.feeStatus}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </TeacherLayout>
  )
}

export function TeacherAnnouncements() {
  const { announcements } = useApp()
  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Announcements</h1>
          <p className="text-slate-500 text-sm mt-1">Stay updated with center news</p>
        </div>
        <div className="space-y-4">
          {announcements.map(a => (
            <div key={a.id} className="card p-5 hover:shadow-md transition-shadow animate-slide-up">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${a.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20' : a.priority === 'medium' ? 'bg-amber-100 dark:bg-amber-900/20' : 'bg-emerald-100 dark:bg-emerald-900/20'}`}>
                  <span className="text-lg">📢</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{a.title}</h3>
                    <Badge color={a.priority === 'high' ? 'red' : a.priority === 'medium' ? 'yellow' : 'green'}>{a.priority}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{a.content}</p>
                  <p className="text-xs text-slate-400 mt-2">📅 {a.date} · By {a.author}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TeacherLayout>
  )
}

export function TeacherProfile() {
  const { user } = useAuth()
  const { teachers } = useApp()
  const profile = teachers.find(t => t.email === user?.email) || teachers[0]

  return (
    <TeacherLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Profile</h1>
          <p className="text-slate-500 text-sm mt-1">Your teacher information</p>
        </div>
        <div className="card p-6">
          <div className="flex items-center gap-5 mb-6 pb-6 border-b border-slate-100 dark:border-slate-700">
            <div className="w-20 h-20 bg-gradient-to-br from-brand-500 to-purple-600 rounded-3xl flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg">
              {profile?.name?.split(' ').map(w => w[0]).join('').slice(0,2)}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">{profile?.name}</h2>
              <p className="text-brand-600 dark:text-brand-400 font-medium">{profile?.subject} Teacher</p>
              <Badge color={profile?.status === 'active' ? 'green' : 'gray'} >{profile?.status}</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ['Email', profile?.email, '📧'],
              ['Phone', profile?.phone, '📞'],
              ['Qualification', profile?.qualification, '🎓'],
              ['Experience', profile?.experience, '⭐'],
              ['Subject', profile?.subject, '📚'],
            ].map(([label, value, icon]) => (
              <div key={label} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
                <p className="text-xs text-slate-400 mb-1">{icon} {label}</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{value || '—'}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TeacherLayout>
  )
}
