import DashboardLayout from './DashboardLayout'
import {
  HiViewGridAdd, HiUsers, HiAcademicCap, HiCurrencyRupee, HiSpeakerphone,
  HiClipboardList, HiBookOpen, HiCollection, HiTemplate, HiCalendar
} from 'react-icons/hi'

const NAV = [
  { path: '/staff', label: 'Dashboard', icon: <HiViewGridAdd /> },
  { path: '/staff/teachers', label: 'Teachers', icon: <HiAcademicCap /> },
  { path: '/staff/students', label: 'Students', icon: <HiUsers /> },
  { path: '/staff/fees', label: 'Fee Management', icon: <HiCurrencyRupee /> },
  { path: '/staff/courses', label: 'Courses', icon: <HiBookOpen /> },
  { path: '/staff/batches', label: 'Batches', icon: <HiCollection /> },
  { path: '/staff/subjects', label: 'Subjects', icon: <HiTemplate /> },
  { path: '/staff/timetable', label: 'Timetable', icon: <HiCalendar /> },
  { path: '/staff/exams', label: 'Exams', icon: <HiClipboardList /> },
  { path: '/staff/announcements', label: 'Announcements', icon: <HiSpeakerphone /> },
]

export default function StaffLayout({ children }) {
  return <DashboardLayout navItems={NAV} title="Staff Panel">{children}</DashboardLayout>
}
