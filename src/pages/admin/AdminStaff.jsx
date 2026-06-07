import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import AdminLayout from '../../layouts/AdminLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import SearchBar from '../../components/common/SearchBar'
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi'

const EMPTY = { name: '', email: '', role: '', phone: '', status: 'active' }

export default function AdminStaff() {
  const { staff, addStaff, updateStaff, deleteStaff } = useApp()
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (s) => { setEditing(s.id); setForm(s); setModal(true) }

  const handleSave = () => {
    if (!form.name || !form.email) return
    editing ? updateStaff(editing, form) : addStaff(form)
    setModal(false)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Manage Staff</h1>
            <p className="text-slate-500 text-sm mt-1">{staff.length} staff members</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
            <HiPlus className="w-4 h-4" /> Add Staff
          </button>
        </div>

        <div className="card p-5">
          <div className="flex gap-3 mb-5">
            <SearchBar value={search} onChange={setSearch} placeholder="Search staff..." />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(s => (
              <div key={s.id} className="flex items-start gap-4 p-4 border border-slate-100 dark:border-slate-700 rounded-2xl hover:border-brand-200 dark:hover:border-brand-700 transition-colors">
                <Avatar name={s.name} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-white text-sm">{s.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{s.role}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{s.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge color={s.status === 'active' ? 'green' : 'gray'}>{s.status}</Badge>
                    <span className="text-xs text-slate-400">{s.phone}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                    <HiPencil className="w-4 h-4 text-blue-500" />
                  </button>
                  <button onClick={() => deleteStaff(s.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                    <HiTrash className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Staff' : 'Add Staff'}>
          <div className="space-y-4">
            {[['Full Name', 'name', 'text'], ['Email', 'email', 'email'], ['Phone', 'phone', 'tel']].map(([label, field, type]) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                <input type={type} value={form[field] || ''} onChange={e => setForm({ ...form, [field]: e.target.value })}
                  className="input-field" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="input-field">
                <option value="">Select role</option>
                {['Coordinator', 'Accountant', 'Receptionist', 'Manager', 'Counselor'].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input-field">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Staff'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </AdminLayout>
  )
}
