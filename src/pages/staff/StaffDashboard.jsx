import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import StatCard from '../../components/common/StatCard'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import { HiUsers, HiAcademicCap, HiBookOpen, HiClipboardList, HiCurrencyRupee, HiCollection } from 'react-icons/hi'

export default function StaffDashboard() {
  const { students, teachers, courses, batches, exams, fees, announcements } = useApp()
  const pending = fees.filter(f => f.status === 'pending').length

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Staff Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage center operations from here.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard icon={<HiUsers />} label="Students" value={students.length} gradient="bg-gradient-to-br from-brand-500 to-brand-700" delay={0} />
          <StatCard icon={<HiAcademicCap />} label="Teachers" value={teachers.length} gradient="bg-gradient-to-br from-purple-500 to-purple-700" delay={50} />
          <StatCard icon={<HiBookOpen />} label="Courses" value={courses.length} gradient="bg-gradient-to-br from-cyan-500 to-cyan-700" delay={100} />
          <StatCard icon={<HiCollection />} label="Batches" value={batches.filter(b => b.status === 'active').length} sub="Active batches" gradient="bg-gradient-to-br from-emerald-500 to-emerald-700" delay={150} />
          <StatCard icon={<HiClipboardList />} label="Exams" value={exams.filter(e => e.status === 'upcoming').length} sub="Upcoming" gradient="bg-gradient-to-br from-amber-500 to-amber-700" delay={200} />
          <StatCard icon={<HiCurrencyRupee />} label="Fee Pending" value={pending} sub="Students" gradient="bg-gradient-to-br from-rose-500 to-rose-700" delay={250} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Recent Activities</h3>
            <div className="space-y-3">
              {[
                { icon: '👤', text: 'New student Arjun Kumar enrolled in Plus Two', time: '2 hrs ago', color: 'bg-brand-100 dark:bg-brand-900/20' },
                { icon: '💳', text: 'Fee payment received from Vishnu P - ₹15,000', time: '4 hrs ago', color: 'bg-emerald-100 dark:bg-emerald-900/20' },
                { icon: '📋', text: 'Monthly Test - January exam scheduled', time: 'Yesterday', color: 'bg-amber-100 dark:bg-amber-900/20' },
                { icon: '📢', text: 'New announcement published by Admin', time: 'Yesterday', color: 'bg-purple-100 dark:bg-purple-900/20' },
                { icon: '🗓️', text: 'Timetable updated for Plus Two batch', time: '2 days ago', color: 'bg-cyan-100 dark:bg-cyan-900/20' },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-9 h-9 ${a.color} rounded-xl flex items-center justify-center flex-shrink-0 text-base`}>{a.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 dark:text-slate-300">{a.text}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Exams */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Upcoming Exams</h3>
            <div className="space-y-3">
              {exams.filter(e => e.status === 'upcoming').map(e => (
                <div key={e.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                  <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/20 rounded-xl flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold text-xs text-center leading-tight">
                    {e.date.split('-')[2]}<br />{new Date(e.date).toLocaleString('en',{month:'short'})}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{e.name}</p>
                    <p className="text-xs text-slate-400">{e.course} · {e.time}</p>
                  </div>
                  <Badge color="brand">{e.subject.split(',')[0]}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Latest Announcements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {announcements.slice(0, 4).map(a => (
              <div key={a.id} className="p-3 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate pr-2">{a.title}</p>
                  <Badge color={a.priority === 'high' ? 'red' : a.priority === 'medium' ? 'yellow' : 'green'}>{a.priority}</Badge>
                </div>
                <p className="text-xs text-slate-400">{a.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StaffLayout>
  )
}
