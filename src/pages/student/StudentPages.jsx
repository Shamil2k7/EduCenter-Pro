import {  useNavigate } from 'react-router-dom'
import StudentLayout from '../../layouts/StudentLayout'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'
import Badge from '../../components/common/Badge'
import { EVENTS } from '../../data/dummy'
import { HiCurrencyRupee, HiCalendar, HiCheckCircle, HiClock,HiLogout } from 'react-icons/hi'


export function StudentFees() {
  const { fees } = useApp()
  const myFee = fees[0]

  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Fees</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Payment history and status</p>
        </div>

        {myFee && (
          <>
            <div className={`rounded-2xl p-5 text-white ${myFee.status === 'paid' ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' : 'bg-gradient-to-br from-amber-500 to-amber-700'}`}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-white/70 text-sm font-medium">Fee Status</p>
                <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase">{myFee.status}</span>
              </div>
              <p className="font-display text-3xl font-bold">₹{myFee.amount.toLocaleString()}</p>
              <p className="text-white/70 text-sm mt-1">{myFee.course}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Total', value: `₹${myFee.amount.toLocaleString()}`, color: 'text-slate-700 dark:text-slate-200' },
                { label: 'Paid', value: `₹${myFee.paid.toLocaleString()}`, color: 'text-emerald-600' },
                { label: 'Pending', value: `₹${myFee.pending.toLocaleString()}`, color: 'text-red-500' },
              ].map(s => (
                <div key={s.label} className="card p-4 text-center">
                  <p className={`font-display font-bold text-lg ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="card p-5">
              <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Payment History</h3>
              <div className="space-y-3">
                {[
                  { date: myFee.lastPaid, amount: myFee.paid, mode: 'Online Transfer', status: 'success' },
                  { date: '2024-08-01', amount: 5000, mode: 'Cash', status: 'success' },
                ].map((p, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-emerald-100 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
                        <HiCheckCircle className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{p.mode}</p>
                        <p className="text-xs text-slate-400">{p.date}</p>
                      </div>
                    </div>
                    <p className="font-semibold text-emerald-600">+₹{p.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </StudentLayout>
  )
}

export function StudentExams() {
  const { exams } = useApp()
  const upcoming = exams.filter(e => e.status === 'upcoming')
  const completed = exams.filter(e => e.status === 'completed')

  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Exams</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{upcoming.length} upcoming · {completed.length} completed</p>
        </div>

        {upcoming.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
              <HiClock className="w-4 h-4 text-brand-500" /> Upcoming Exams
            </h2>
            <div className="space-y-3">
              {upcoming.map(e => (
                <div key={e.id} className="card p-4 border-l-4 border-brand-500 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white">{e.name}</h3>
                      <p className="text-sm text-brand-600 dark:text-brand-400 mt-0.5">{e.subject}</p>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>📅 {e.date}</span>
                        <span>⏰ {e.time}</span>
                        <span>⏱ {e.duration}</span>
                        <span>📊 {e.maxMarks} marks</span>
                      </div>
                    </div>
                    <Badge color="brand">Upcoming</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {completed.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-slate-500 mb-3 flex items-center gap-2">
              <HiCheckCircle className="w-4 h-4 text-emerald-500" /> Completed Exams
            </h2>
            <div className="space-y-3">
              {completed.map(e => (
                <div key={e.id} className="card p-4 opacity-75 hover:opacity-100 transition-opacity">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-700 dark:text-slate-300">{e.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{e.subject} · {e.date}</p>
                    </div>
                    <Badge color="green">Completed</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  )
}

export function StudentEvents() {
  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Events</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Upcoming center events</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EVENTS.map(e => (
            <div key={e.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/20 rounded-2xl flex flex-col items-center justify-center flex-shrink-0">
                  <p className="font-display font-bold text-lg text-purple-700 dark:text-purple-300 leading-none">{e.date.split('-')[2]}</p>
                  <p className="text-xs text-purple-500 font-semibold">{new Date(e.date).toLocaleString('en',{month:'short'})}</p>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 dark:text-white">{e.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">⏰ {e.time} · 📍 {e.venue}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{e.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StudentLayout>
  )
}

export function StudentAnnouncements() {
  const { announcements } = useApp()
  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Announcements</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Latest news and updates</p>
        </div>
        <div className="space-y-4">
          {announcements.map(a => (
            <div key={a.id} className="card p-5 hover:shadow-md transition-shadow animate-slide-up">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-lg ${a.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20' : a.priority === 'medium' ? 'bg-amber-100 dark:bg-amber-900/20' : 'bg-emerald-100 dark:bg-emerald-900/20'}`}>📢</div>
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
    </StudentLayout>
  )
}

export function StudentProfile() {
  const { user } = useAuth()
  const { students } = useApp()
  const me = students.find(s => s.email === user?.email) || students[0]
  const {  logout } = useAuth()
const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <StudentLayout>
      <div className="p-4 lg:p-6 space-y-5 max-w-lg">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Profile</h1>
        </div>
        <div className="card p-6 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-brand-500 to-purple-600 rounded-3xl flex items-center justify-center text-white font-display font-bold text-2xl mx-auto mb-3 shadow-lg">
            {me?.name?.split(' ').map(w => w[0]).join('').slice(0, 2)}
          </div>
          <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">{me?.name}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{me?.course} · {me?.rollNo}</p>
          <Badge color="green">Active Student</Badge>
        </div>
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Student Details</h3>
          <div className="space-y-3">
            {[
              ['📧 Email', me?.email],
              ['📞 Phone', me?.phone],
              ['📚 Course', me?.course],
              ['🗓️ Batch', me?.batch],
              ['🔖 Roll No', me?.rollNo],
              ['✅ Attendance', `${me?.attendance}%`],
              
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</span>
                
              </div>
            ))}
            <button onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium text-sm transition-colors">
                              <HiLogout className="w-4 h-4" /> Logout
                            </button>
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}
