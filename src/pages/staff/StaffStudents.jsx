import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import SearchBar from '../../components/common/SearchBar'
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi'

const EMPTY = { name: '', email: '', phone: '', course: '', batch: '', rollNo: '', feeStatus: 'pending', attendance: 0 }

export default function StaffStudents() {
  const { students, courses, batches, addStudent, updateStudent, deleteStudent } = useApp()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.course.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || s.feeStatus === filter
    return matchSearch && matchFilter
  })

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (s) => { setEditing(s.id); setForm(s); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateStudent(editing, form) : addStudent(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Students</h1>
            <p className="text-slate-500 text-sm mt-1">{students.length} enrolled students</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
            <HiPlus className="w-4 h-4" /> Add Student
          </button>
        </div>

        <div className="card p-5">
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="flex-1 min-w-48"><SearchBar value={search} onChange={setSearch} placeholder="Search students..." /></div>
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
                {['Student', 'Roll No', 'Course', 'Batch', 'Phone', 'Attendance', 'Fee', 'Actions'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={s.name} size="sm" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{s.name}</p>
                          <p className="text-xs text-slate-400">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{s.rollNo}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{s.course}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400 max-w-[140px] truncate">{s.batch}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{s.phone}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-600 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${s.attendance >= 90 ? 'bg-emerald-500' : s.attendance >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${s.attendance}%` }} />
                        </div>
                        <span className="text-xs text-slate-500">{s.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge color={s.feeStatus === 'paid' ? 'green' : 'yellow'}>{s.feeStatus}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                          <HiPencil className="w-4 h-4 text-blue-500" />
                        </button>
                        <button onClick={() => deleteStudent(s.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                          <HiTrash className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Student' : 'Add Student'} size="lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[['Full Name', 'name', 'text'], ['Email', 'email', 'email'], ['Phone', 'phone', 'tel'], ['Roll No', 'rollNo', 'text']].map(([label, field, type]) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                <input type={type} value={form[field] || ''} onChange={e => setForm({ ...form, [field]: e.target.value })} className="input-field" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Course</label>
              <select value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} className="input-field">
                <option value="">Select course</option>
                {courses.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Batch</label>
              <select value={form.batch} onChange={e => setForm({ ...form, batch: e.target.value })} className="input-field">
                <option value="">Select batch</option>
                {batches.map(b => <option key={b.id}>{b.name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-4 mt-2">
            <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Student'}</button>
            <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}
