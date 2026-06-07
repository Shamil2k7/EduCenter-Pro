import DashboardLayout from './DashboardLayout'
import {
  HiViewGridAdd, HiUsers, HiUserGroup, HiCurrencyRupee, HiSpeakerphone,
  HiPhotograph, HiQuestionMarkCircle, HiCog
} from 'react-icons/hi'

const NAV = [
  { path: '/admin', label: 'Dashboard', icon: <HiViewGridAdd /> },
  { path: '/admin/staff', label: 'Manage Staff', icon: <HiUserGroup /> },
  { path: '/admin/fees', label: 'Fee Management', icon: <HiCurrencyRupee /> },
  { path: '/admin/carousel', label: 'Carousel', icon: <HiPhotograph /> },
  { path: '/admin/announcements', label: 'Announcements', icon: <HiSpeakerphone /> },
  { path: '/admin/support', label: 'Help & Support', icon: <HiQuestionMarkCircle /> },
  { path: '/admin/settings', label: 'Settings', icon: <HiCog /> },
]

export default function AdminLayout({ children }) {
  return <DashboardLayout navItems={NAV} title="Center Admin">{children}</DashboardLayout>
}
