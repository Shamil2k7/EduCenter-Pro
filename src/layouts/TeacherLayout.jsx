import DashboardLayout from './DashboardLayout'
import {
  HiHome, HiSpeakerphone, HiCalendar, HiClipboardList, HiUpload, HiUsers, HiUser
} from 'react-icons/hi'

const NAV = [
  { path: '/teacher', label: 'Home', icon: <HiHome /> },
  { path: '/teacher/timetable', label: 'My Timetable', icon: <HiCalendar /> },
  { path: '/teacher/exams', label: 'Exams', icon: <HiClipboardList /> },
  { path: '/teacher/materials', label: 'Study Materials', icon: <HiUpload /> },
  { path: '/teacher/students', label: 'My Students', icon: <HiUsers /> },
  { path: '/teacher/announcements', label: 'Announcements', icon: <HiSpeakerphone /> },
  { path: '/teacher/profile', label: 'Profile', icon: <HiUser /> },
]

export default function TeacherLayout({ children }) {
  return <DashboardLayout navItems={NAV} title="Teacher Panel">{children}</DashboardLayout>
}
