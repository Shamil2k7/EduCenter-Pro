import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Avatar from '../components/common/Avatar'
import { HiHome, HiCalendar, HiAcademicCap, HiBookOpen, HiUser, HiMoon, HiSun, HiBell, HiLogout, HiClipboardList, HiCurrencyRupee } from 'react-icons/hi'
const HiCalendarEvent = HiCalendar

const BOTTOM_NAV = [
  { path: '/student', label: 'Home', icon: <HiHome className="w-5 h-5" /> },
  { path: '/student/timetable', label: 'Timetable', icon: <HiCalendar className="w-5 h-5" /> },
  { path: '/student/exams', label: 'Exams', icon: <HiClipboardList className="w-5 h-5" /> },
  { path: '/student/fees', label: 'Fees', icon: <HiCurrencyRupee className="w-5 h-5" /> },
  { path: '/student/profile', label: 'Profile', icon: <HiUser className="w-5 h-5" /> },
]

const DRAWER_NAV = [
  { path: '/student', label: 'Home', icon: <HiHome /> },
  { path: '/student/timetable', label: 'Timetable', icon: <HiCalendar /> },
  { path: '/student/teachers', label: 'Teachers', icon: <HiAcademicCap /> },
  { path: '/student/materials', label: 'Study Materials', icon: <HiBookOpen /> },
  { path: '/student/attendance', label: 'Attendance', icon: <HiClipboardList /> },
  { path: '/student/fees', label: 'Fees', icon: <HiCurrencyRupee /> },
  { path: '/student/exams', label: 'Exams', icon: <HiClipboardList /> },
  { path: '/student/events', label: 'Events', icon: <HiCalendarEvent /> },
  { path: '/student/profile', label: 'Profile', icon: <HiUser /> },
]

export default function StudentLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, darkMode, toggleDark } = useAuth()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      {/* Top bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 h-14 flex items-center gap-3 sticky top-0 z-10 flex-shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
          <HiAcademicCap className="w-4 h-4 text-white" />
        </div>
        <span className="font-display font-bold text-slate-800 dark:text-white">EduCenter</span>
        <div className="flex-1" />
        <button onClick={toggleDark} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
          {darkMode ? <HiSun className="w-4 h-4 text-amber-500" /> : <HiMoon className="w-4 h-4 text-slate-500" />}
        </button>
        <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 relative">
          <HiBell className="w-4 h-4 text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <Avatar name={user?.name} size="sm" />
      </header>

      {/* Desktop sidebar + content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-56 flex-col bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800">
          <div className="px-3 py-4 flex-1 space-y-1 overflow-y-auto">
            {DRAWER_NAV.map(item => {
              const active = location.pathname === item.path
              return (
                <Link key={item.path} to={item.path}
                  className={`sidebar-link ${active ? 'active' : ''}`}>
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
          <div className="px-3 py-3 border-t border-slate-100 dark:border-slate-800">
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium text-sm transition-colors">
              <HiLogout className="w-4 h-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-6 animate-fade-in">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 z-20 px-2 py-2">
        <div className="flex items-center justify-around">
          {BOTTOM_NAV.map(item => {
            const active = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'}`}>
                {item.icon}
                <span className="text-[10px] font-semibold">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
