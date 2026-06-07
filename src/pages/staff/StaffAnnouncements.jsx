import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import { HiPlus, HiPencil, HiTrash, HiSpeakerphone } from 'react-icons/hi'

const EMPTY = { title: '', content: '', priority: 'medium', target: 'all' }

export default function StaffAnnouncements() {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (a) => { setEditing(a.id); setForm(a); setModal(true) }
  const handleSave = () => {
    if (!form.title) return
    const data = { ...form, date: new Date().toISOString().split('T')[0], author: 'Staff' }
    editing ? updateAnnouncement(editing, data) : addAnnouncement(data)
    setModal(false)
  }

  const priorityColor = { high: 'red', medium: 'yellow', low: 'green' }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Announcements</h1>
            <p className="text-slate-500 text-sm mt-1">Manage and publish announcements</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><HiPlus className="w-4 h-4" /> Create</button>
        </div>
        <div className="space-y-4">
          {announcements.map(a => (
            <div key={a.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/20 rounded-xl flex items-center justify-center">
                  <HiSpeakerphone className="w-5 h-5 text-brand-600" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{a.title}</h3>
                    <Badge color={priorityColor[a.priority]}>{a.priority}</Badge>
                    <Badge color="gray">{a.target}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{a.content}</p>
                  <p className="text-xs text-slate-400 mt-2">{a.date} · By {a.author}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(a)} className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl"><HiPencil className="w-4 h-4 text-blue-500" /></button>
                  <button onClick={() => deleteAnnouncement(a.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"><HiTrash className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Announcement' : 'Create Announcement'} size="lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Content</label>
              <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={4} className="input-field resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Priority</label>
                <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} className="input-field">
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Target</label>
                <select value={form.target} onChange={e => setForm({ ...form, target: e.target.value })} className="input-field">
                  <option value="all">All</option>
                  <option value="students">Students</option>
                  <option value="teachers">Teachers</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Publish'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}
