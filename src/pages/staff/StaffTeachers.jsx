import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import SearchBar from '../../components/common/SearchBar'
import { HiPlus, HiPencil, HiTrash, HiMail, HiPhone } from 'react-icons/hi'

const EMPTY = { name: '', email: '', subject: '', phone: '', qualification: '', experience: '', status: 'active' }

export default function StaffTeachers() {
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useApp()
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (t) => { setEditing(t.id); setForm(t); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateTeacher(editing, form) : addTeacher(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Teacher Management</h1>
            <p className="text-slate-500 text-sm mt-1">{teachers.length} teachers</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
            <HiPlus className="w-4 h-4" /> Add Teacher
          </button>
        </div>

        <div className="card p-5">
          <SearchBar value={search} onChange={setSearch} placeholder="Search teachers..." />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
            {filtered.map(t => (
              <div key={t.id} className="border border-slate-100 dark:border-slate-700 rounded-2xl p-4 hover:border-brand-200 dark:hover:border-brand-700 transition-all hover:shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={t.name} size="md" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white text-sm">{t.name}</p>
                      <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">{t.subject}</p>
                    </div>
                  </div>
                  <Badge color={t.status === 'active' ? 'green' : 'gray'}>{t.status}</Badge>
                </div>
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <HiMail className="w-3.5 h-3.5" /> {t.email}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <HiPhone className="w-3.5 h-3.5" /> {t.phone}
                  </div>
                </div>
                <div className="flex gap-2 text-xs text-slate-400 mb-3">
                  <span className="bg-slate-50 dark:bg-slate-700 px-2 py-1 rounded-lg">{t.qualification}</span>
                  <span className="bg-slate-50 dark:bg-slate-700 px-2 py-1 rounded-lg">{t.experience}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(t)} className="flex-1 btn-secondary text-xs py-1.5 flex items-center justify-center gap-1">
                    <HiPencil className="w-3 h-3" /> Edit
                  </button>
                  <button onClick={() => deleteTeacher(t.id)} className="flex-1 btn-danger text-xs py-1.5 flex items-center justify-center gap-1">
                    <HiTrash className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Teacher' : 'Add Teacher'}>
          <div className="space-y-4">
            {[['Full Name', 'name', 'text'], ['Email', 'email', 'email'], ['Phone', 'phone', 'tel'], ['Qualification', 'qualification', 'text'], ['Experience', 'experience', 'text']].map(([label, field, type]) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                <input type={type} value={form[field] || ''} onChange={e => setForm({ ...form, [field]: e.target.value })} className="input-field" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
              <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input-field">
                <option value="">Select subject</option>
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Social Science'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Teacher'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}
