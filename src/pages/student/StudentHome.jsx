import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'
import StudentLayout from '../../layouts/StudentLayout'
import Badge from '../../components/common/Badge'
import { HiChevronLeft, HiChevronRight, HiCalendar, HiSpeakerphone, HiClipboardList, HiCurrencyRupee } from 'react-icons/hi'

const SLIDES = [
  { title: 'Welcome to EduCenter Pro', subtitle: 'Empowering your learning journey every day', bg: 'from-brand-600 via-brand-700 to-brand-900', emoji: '🎓' },
  { title: 'NEET 2025 — Final Push!', subtitle: 'Mock tests every Saturday · Expert guidance available', bg: 'from-purple-600 via-purple-700 to-purple-900', emoji: '🔬' },
  { title: 'Study Smart, Score High', subtitle: 'New notes uploaded for Physics & Chemistry', bg: 'from-cyan-600 via-cyan-700 to-cyan-900', emoji: '📚' },
]

export default function StudentHome() {
  const { user } = useAuth()
  const { announcements, exams, events } = useApp()
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 4000)
    return () => clearInterval(t)
  }, [])

  const quickLinks = [
    { label: 'Timetable', icon: '🗓️', to: '/student/timetable', color: 'from-brand-500 to-brand-700' },
    { label: 'Materials', icon: '📖', to: '/student/materials', color: 'from-purple-500 to-purple-700' },
    { label: 'My Fees', icon: '💳', to: '/student/fees', color: 'from-emerald-500 to-emerald-700' },
    { label: 'Attendance', icon: '✅', to: '/student/attendance', color: 'from-cyan-500 to-cyan-700' },
    { label: 'Exams', icon: '📝', to: '/student/exams', color: 'from-amber-500 to-amber-700' },
    { label: 'Events', icon: '🎉', to: '/student/events', color: 'from-rose-500 to-rose-700' },
  ]

  return (
    <StudentLayout>
      <div className="space-y-5 p-4 lg:p-6">
        {/* Greeting */}
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'} 👋</p>
          <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">{user?.name}</h1>
        </div>

        {/* Carousel */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg select-none">
          <div className={`bg-gradient-to-br ${SLIDES[slide].bg} p-7 text-white transition-all duration-500`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-8 text-8xl opacity-30">{SLIDES[slide].emoji}</div>
            </div>
            <div className="relative z-10">
              <p className="text-4xl mb-3">{SLIDES[slide].emoji}</p>
              <h2 className="font-display text-xl font-bold leading-tight">{SLIDES[slide].title}</h2>
              <p className="text-white/75 text-sm mt-1">{SLIDES[slide].subtitle}</p>
            </div>
            <button onClick={() => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
              <HiChevronLeft className="w-4 h-4 text-white" />
            </button>
            <button onClick={() => setSlide(s => (s + 1) % SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
              <HiChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)}
                className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-5 bg-white' : 'w-1.5 bg-white/40'}`} />
            ))}
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Attendance', value: '92%', icon: '✅', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { label: 'Upcoming Exams', value: exams.filter(e => e.status === 'upcoming').length, icon: '📝', color: 'text-brand-600', bg: 'bg-brand-50 dark:bg-brand-900/20' },
            { label: 'Fee Status', value: 'Paid', icon: '💳', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
            { label: 'Materials', value: '5', icon: '📚', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          ].map(s => (
            <div key={s.label} className={`card p-4 text-center ${s.bg}`}>
              <p className="text-2xl mb-1">{s.icon}</p>
              <p className={`font-display font-bold text-xl ${s.color}`}>{s.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="font-display font-semibold text-slate-800 dark:text-white mb-3">Quick Access</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {quickLinks.map(l => (
              <Link key={l.label} to={l.to}
                className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-md hover:-translate-y-0.5 transition-all text-center">
                <div className={`w-11 h-11 bg-gradient-to-br ${l.color} rounded-xl flex items-center justify-center text-xl shadow-sm`}>
                  {l.icon}
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{l.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-slate-800 dark:text-white flex items-center gap-2">
              <HiSpeakerphone className="w-5 h-5 text-brand-500" /> Announcements
            </h2>
            <Link to="/student/announcements" className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline">See all</Link>
          </div>
          <div className="space-y-3">
            {announcements.slice(0, 3).map(a => (
              <div key={a.id} className="card p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${a.priority === 'high' ? 'bg-red-500' : a.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 line-clamp-1">{a.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{a.content}</p>
                    <p className="text-xs text-slate-400 mt-1">{a.date}</p>
                  </div>
                  <Badge color={a.priority === 'high' ? 'red' : a.priority === 'medium' ? 'yellow' : 'green'}>{a.priority}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-slate-800 dark:text-white flex items-center gap-2">
              <HiCalendar className="w-5 h-5 text-purple-500" /> Upcoming Events
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}
