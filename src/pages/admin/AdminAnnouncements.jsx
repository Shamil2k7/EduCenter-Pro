import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import AdminLayout from '../../layouts/AdminLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import { HiPlus, HiPencil, HiTrash, HiSpeakerphone } from 'react-icons/hi'

const EMPTY = { title: '', content: '', priority: 'medium', target: 'all' }

export default function AdminAnnouncements() {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (a) => { setEditing(a.id); setForm(a); setModal(true) }

  const handleSave = () => {
    if (!form.title || !form.content) return
    const data = { ...form, date: new Date().toISOString().split('T')[0], author: 'Admin' }
    editing ? updateAnnouncement(editing, data) : addAnnouncement(data)
    setModal(false)
  }

  const priorityColor = { high: 'red', medium: 'yellow', low: 'green' }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Announcements</h1>
            <p className="text-slate-500 text-sm mt-1">{announcements.length} announcements</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
            <HiPlus className="w-4 h-4" /> Create
          </button>
        </div>

        <div className="space-y-4">
          {announcements.map(a => (
            <div key={a.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${a.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20' : a.priority === 'medium' ? 'bg-amber-100 dark:bg-amber-900/20' : 'bg-emerald-100 dark:bg-emerald-900/20'}`}>
                    <HiSpeakerphone className={`w-5 h-5 ${a.priority === 'high' ? 'text-red-500' : a.priority === 'medium' ? 'text-amber-500' : 'text-emerald-500'}`} />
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
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => openEdit(a)} className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl">
                    <HiPencil className="w-4 h-4 text-blue-500" />
                  </button>
                  <button onClick={() => deleteAnnouncement(a.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl">
                    <HiTrash className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Announcement' : 'Create Announcement'} size="lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Announcement title..." />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Content</label>
              <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5}
                className="input-field resize-none" placeholder="Write your announcement..." />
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
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Target Audience</label>
                <select value={form.target} onChange={e => setForm({ ...form, target: e.target.value })} className="input-field">
                  <option value="all">All</option>
                  <option value="students">Students</option>
                  <option value="teachers">Teachers</option>
                  <option value="staff">Staff</option>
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
    </AdminLayout>
  )
}
