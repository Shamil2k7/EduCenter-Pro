import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import AdminLayout from '../../layouts/AdminLayout'
import Badge from '../../components/common/Badge'
import SearchBar from '../../components/common/SearchBar'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { CHART_DATA } from '../../data/dummy'

export default function AdminFees() {
  const { fees } = useApp()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = fees.filter(f => {
    const matchSearch = f.student.toLowerCase().includes(search.toLowerCase()) || f.course.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || f.status === filter
    return matchSearch && matchFilter
  })

  const total = fees.reduce((s, f) => s + f.amount, 0)
  const collected = fees.reduce((s, f) => s + f.paid, 0)
  const pending = fees.reduce((s, f) => s + f.pending, 0)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Fee Management</h1>
          <p className="text-slate-500 text-sm mt-1">Track student fee payments and reports</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Fees', value: `₹${total.toLocaleString()}`, color: 'from-brand-500 to-brand-700' },
            { label: 'Collected', value: `₹${collected.toLocaleString()}`, color: 'from-emerald-500 to-emerald-700' },
            { label: 'Pending', value: `₹${pending.toLocaleString()}`, color: 'from-amber-500 to-amber-700' },
          ].map(s => (
            <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 text-white`}>
              <p className="text-white/70 text-sm font-medium">{s.label}</p>
              <p className="text-3xl font-display font-bold mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Monthly Fee Collection</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={CHART_DATA.feeCollection} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `₹${v / 1000}K`} />
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} />
              <Bar dataKey="collected" fill="#6366f1" radius={[4, 4, 0, 0]} name="Collected" />
              <Bar dataKey="pending" fill="#fcd34d" radius={[4, 4, 0, 0]} name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <div className="flex flex-wrap gap-3 mb-5">
            <SearchBar value={search} onChange={setSearch} placeholder="Search students..." />
            <div className="flex gap-2">
              {['all', 'paid', 'pending'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${filter === f ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100 dark:border-slate-700">
                {['Student', 'Course', 'Total Fee', 'Paid', 'Pending', 'Last Paid', 'Status'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map(f => (
                  <tr key={f.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200">{f.student}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{f.course}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">₹{f.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-emerald-600">₹{f.paid.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-red-500">₹{f.pending.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{f.lastPaid}</td>
                    <td className="px-4 py-3"><Badge color={f.status === 'paid' ? 'green' : 'yellow'}>{f.status}</Badge></td>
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
