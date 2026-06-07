import { useApp } from '../../context/AppContext'
import AdminLayout from '../../layouts/AdminLayout'
import StatCard from '../../components/common/StatCard'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import { CHART_DATA } from '../../data/dummy'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts'
import { HiUsers, HiAcademicCap, HiUserGroup, HiBookOpen, HiClipboardList, HiCurrencyRupee } from 'react-icons/hi'

export default function AdminDashboard() {
  const { students, teachers, staff, courses, exams, announcements, fees } = useApp()
  const totalFeeCollected = fees.reduce((s, f) => s + f.paid, 0)
  const pendingFees = fees.reduce((s, f) => s + f.pending, 0)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Welcome back! Here's what's happening at your center.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard icon={<HiUsers />} label="Students" value={students.length} sub="+12 this month" gradient="bg-gradient-to-br from-brand-500 to-brand-700" delay={0} />
          <StatCard icon={<HiAcademicCap />} label="Teachers" value={teachers.length} sub="Active faculty" gradient="bg-gradient-to-br from-purple-500 to-purple-700" delay={50} />
          <StatCard icon={<HiUserGroup />} label="Staff" value={staff.length} sub="Support staff" gradient="bg-gradient-to-br from-cyan-500 to-cyan-700" delay={100} />
          <StatCard icon={<HiBookOpen />} label="Courses" value={courses.length} sub="Active programs" gradient="bg-gradient-to-br from-emerald-500 to-emerald-700" delay={150} />
          <StatCard icon={<HiClipboardList />} label="Upcoming Exams" value={exams.filter(e => e.status === 'upcoming').length} sub="This month" gradient="bg-gradient-to-br from-amber-500 to-amber-700" delay={200} />
          <StatCard icon={<HiCurrencyRupee />} label="Collected" value={`₹${(totalFeeCollected / 1000).toFixed(0)}K`} sub={`₹${(pendingFees / 1000).toFixed(0)}K pending`} gradient="bg-gradient-to-br from-rose-500 to-rose-700" delay={250} />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Fee Collection (6 Months)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={CHART_DATA.feeCollection} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `₹${v / 1000}K`} />
                <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} />
                <Bar dataKey="collected" fill="#6366f1" radius={[4, 4, 0, 0]} name="Collected" />
                <Bar dataKey="pending" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Student Growth</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={CHART_DATA.studentGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4, fill: '#6366f1' }} name="Students" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Course Distribution Pie */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Course Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={CHART_DATA.courseDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value">
                  {CHART_DATA.courseDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Announcements */}
          <div className="card p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-slate-800 dark:text-white">Recent Announcements</h3>
              <a href="/admin/announcements" className="text-xs text-brand-600 hover:underline">View all</a>
            </div>
            <div className="space-y-3">
              {announcements.slice(0, 4).map(a => (
                <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${a.priority === 'high' ? 'bg-red-500' : a.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{a.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.date} · {a.author}</p>
                  </div>
                  <Badge color={a.priority === 'high' ? 'red' : a.priority === 'medium' ? 'yellow' : 'green'}>{a.priority}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Exams */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Upcoming Exams</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100 dark:border-slate-700">
                {['Exam', 'Course', 'Subject', 'Date', 'Time', 'Status'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {exams.map(e => (
                  <tr key={e.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200">{e.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{e.course}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{e.subject}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{e.date}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{e.time}</td>
                    <td className="px-4 py-3"><Badge color={e.status === 'upcoming' ? 'brand' : 'green'}>{e.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
