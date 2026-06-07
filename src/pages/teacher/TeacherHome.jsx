import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'
import TeacherLayout from '../../layouts/TeacherLayout'
import { Link } from 'react-router-dom'
import { TIMETABLE } from '../../data/dummy'
import { HiClipboardList, HiUpload, HiUsers, HiCalendar, HiSpeakerphone } from 'react-icons/hi'

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

export default function TeacherHome() {
  const { user } = useAuth()
  const { announcements, exams } = useApp()
  const today = DAYS[new Date().getDay()]
  const todayClasses = TIMETABLE[today] || TIMETABLE['Monday']

  const SUBJECT_COLORS = {
    Mathematics: 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800',
    Physics: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
    Chemistry: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800',
    Biology: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
    English: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
  }

  return (
    <TeacherLayout>
      <div className="space-y-6">
        {/* Welcome Card */}
        <div className="bg-gradient-to-br from-brand-600 via-brand-700 to-purple-700 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-10 translate-x-10" />
          <div className="absolute bottom-0 left-20 w-28 h-28 bg-white/5 rounded-full translate-y-8" />
          <div className="relative z-10">
            <p className="text-brand-200 text-sm font-medium">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'} 👋</p>
            <h1 className="font-display text-2xl font-bold mt-1">{user?.name}</h1>
            <p className="text-brand-200 text-sm mt-1">{user?.subject || 'Mathematics'} · EduCenter Pro</p>
            <div className="flex gap-4 mt-4">
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="font-display font-bold text-xl">{todayClasses.length}</p>
                <p className="text-xs text-white/70">Classes Today</p>
              </div>
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="font-display font-bold text-xl">{exams.filter(e => e.status === 'upcoming').length}</p>
                <p className="text-xs text-white/70">Upcoming Exams</p>
              </div>
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="font-display font-bold text-xl">32</p>
                <p className="text-xs text-white/70">My Students</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="font-display font-semibold text-slate-800 dark:text-white mb-3 text-lg">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Schedule Exam', icon: <HiClipboardList className="w-6 h-6" />, to: '/teacher/exams', color: 'bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' },
              { label: 'Upload Material', icon: <HiUpload className="w-6 h-6" />, to: '/teacher/materials', color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400' },
              { label: 'View Students', icon: <HiUsers className="w-6 h-6" />, to: '/teacher/students', color: 'bg-cyan-100 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400' },
              { label: 'Timetable', icon: <HiCalendar className="w-6 h-6" />, to: '/teacher/timetable', color: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' },
            ].map(a => (
              <Link key={a.label} to={a.to}
                className="card p-4 flex flex-col items-center gap-2 hover:shadow-md transition-all hover:-translate-y-0.5 text-center">
                <div className={`w-12 h-12 ${a.color} rounded-2xl flex items-center justify-center`}>{a.icon}</div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Classes */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <HiCalendar className="w-5 h-5 text-brand-500" />
              Today's Classes
              <span className="text-sm font-normal text-slate-400 ml-1">({today})</span>
            </h3>
            <div className="space-y-3">
              {todayClasses.map((slot, i) => (
                <div key={i} className={`border rounded-xl p-3 ${SUBJECT_COLORS[slot.subject] || 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">{slot.subject}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Room {slot.room}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{slot.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <HiSpeakerphone className="w-5 h-5 text-purple-500" /> Latest Announcements
            </h3>
            <div className="space-y-3">
              {announcements.slice(0, 4).map(a => (
                <div key={a.id} className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 line-clamp-1">{a.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-slate-400">{a.date}</p>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${a.priority === 'high' ? 'bg-red-100 text-red-600' : a.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                      {a.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TeacherLayout>
  )
}
