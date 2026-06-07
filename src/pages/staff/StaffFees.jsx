import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import SearchBar from '../../components/common/SearchBar'
import { HiPencil, HiCurrencyRupee } from 'react-icons/hi'

export default function StaffFees() {
  const { fees, updateFee } = useApp()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [modal, setModal] = useState(false)
  const [selected, setSelected] = useState(null)
  const [payAmount, setPayAmount] = useState('')

  const filtered = fees.filter(f => {
    const ms = f.student.toLowerCase().includes(search.toLowerCase())
    const mf = filter === 'all' || f.status === filter
    return ms && mf
  })

  const openUpdate = (f) => { setSelected(f); setPayAmount(''); setModal(true) }
  const handleUpdate = () => {
    const extra = parseInt(payAmount) || 0
    const newPaid = Math.min(selected.paid + extra, selected.amount)
    const newPending = selected.amount - newPaid
    updateFee(selected.id, { paid: newPaid, pending: newPending, status: newPending === 0 ? 'paid' : 'pending', lastPaid: new Date().toISOString().split('T')[0] })
    setModal(false)
  }

  const totalPaid = fees.reduce((s, f) => s + f.paid, 0)
  const totalPending = fees.reduce((s, f) => s + f.pending, 0)

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Fee Management</h1>
          <p className="text-slate-500 text-sm mt-1">Update and track student fee payments</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-5 text-white">
            <p className="text-white/70 text-sm">Total Collected</p>
            <p className="text-3xl font-display font-bold mt-1">₹{totalPaid.toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-5 text-white">
            <p className="text-white/70 text-sm">Total Pending</p>
            <p className="text-3xl font-display font-bold mt-1">₹{totalPending.toLocaleString()}</p>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="flex-1 min-w-48"><SearchBar value={search} onChange={setSearch} placeholder="Search student..." /></div>
            <div className="flex gap-2">
              {['all', 'paid', 'pending'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${filter === f ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100 dark:border-slate-700">
                {['Student', 'Course', 'Total', 'Paid', 'Pending', 'Last Payment', 'Status', 'Action'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map(f => (
                  <tr key={f.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200">{f.student}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{f.course}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">₹{f.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-emerald-600">₹{f.paid.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-red-500">₹{f.pending.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{f.lastPaid}</td>
                    <td className="px-4 py-3"><Badge color={f.status === 'paid' ? 'green' : 'yellow'}>{f.status}</Badge></td>
                    <td className="px-4 py-3">
                      {f.status === 'pending' && (
                        <button onClick={() => openUpdate(f)} className="flex items-center gap-1 text-xs btn-primary py-1.5 px-3">
                          <HiCurrencyRupee className="w-3 h-3" /> Update
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title="Update Fee Payment">
          {selected && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
                <p className="font-semibold text-slate-800 dark:text-white">{selected.student}</p>
                <p className="text-sm text-slate-500 mt-0.5">{selected.course}</p>
                <div className="grid grid-cols-3 gap-3 mt-3 text-center">
                  <div><p className="text-xs text-slate-400">Total</p><p className="font-bold text-slate-700 dark:text-slate-200">₹{selected.amount.toLocaleString()}</p></div>
                  <div><p className="text-xs text-slate-400">Paid</p><p className="font-bold text-emerald-600">₹{selected.paid.toLocaleString()}</p></div>
                  <div><p className="text-xs text-slate-400">Pending</p><p className="font-bold text-red-500">₹{selected.pending.toLocaleString()}</p></div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Payment Amount (₹)</label>
                <input type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} max={selected.pending}
                  className="input-field" placeholder={`Max: ₹${selected.pending.toLocaleString()}`} />
              </div>
              <div className="flex gap-3">
                <button className="btn-primary flex-1" onClick={handleUpdate}>Record Payment</button>
                <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </StaffLayout>
  )
}
