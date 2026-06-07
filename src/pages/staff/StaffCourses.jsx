import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi'

const EMPTY_COURSE = { name: '', description: '', duration: '', fee: 0 }
const EMPTY_BATCH = { name: '', course: '', students: 0, startDate: '', endDate: '', status: 'active' }
const EMPTY_SUBJECT = { name: '', code: '', courses: [], teacher: '' }

function Section({ title, children, action }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-slate-800 dark:text-white">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}

export function StaffCourses() {
  const { courses, addCourse, updateCourse, deleteCourse } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_COURSE)

  const openAdd = () => { setEditing(null); setForm(EMPTY_COURSE); setModal(true) }
  const openEdit = (c) => { setEditing(c.id); setForm(c); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateCourse(editing, form) : addCourse(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Course Management</h1>
            <p className="text-slate-500 text-sm mt-1">{courses.length} courses available</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Course</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {courses.map(c => (
            <div key={c.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center text-2xl">
                  {['Plus One','Plus Two'].includes(c.name) ? '📚' : c.name === 'NEET' ? '🔬' : c.name === 'JEE' ? '🚀' : c.name === 'PSC' ? '📋' : '🎓'}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(c)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><HiPencil className="w-4 h-4 text-blue-500" /></button>
                  <button onClick={() => deleteCourse(c.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><HiTrash className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
              <h3 className="font-display font-bold text-slate-800 dark:text-white">{c.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{c.description}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">₹{c.fee?.toLocaleString()}</span>
                <span className="text-xs text-slate-400">{c.duration}</span>
                <Badge color="blue">{c.students} students</Badge>
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Course' : 'Add Course'}>
          <div className="space-y-4">
            {[['Course Name', 'name', 'text'], ['Description', 'description', 'text'], ['Duration', 'duration', 'text']].map(([label, field, type]) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                <input type={type} value={form[field] || ''} onChange={e => setForm({ ...form, [field]: e.target.value })} className="input-field" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Fee (₹)</label>
              <input type="number" value={form.fee || ''} onChange={e => setForm({ ...form, fee: parseInt(e.target.value) })} className="input-field" />
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Course'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}

export function StaffBatches() {
  const { batches, courses, addBatch, updateBatch, deleteBatch } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_BATCH)

  const openAdd = () => { setEditing(null); setForm(EMPTY_BATCH); setModal(true) }
  const openEdit = (b) => { setEditing(b.id); setForm(b); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateBatch(editing, form) : addBatch(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Batch Management</h1>
            <p className="text-slate-500 text-sm mt-1">{batches.length} batches</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Batch</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {batches.map(b => (
            <div key={b.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{b.name}</h3>
                  <p className="text-sm text-slate-500">{b.course}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge color={b.status === 'active' ? 'green' : 'gray'}>{b.status}</Badge>
                  <button onClick={() => openEdit(b)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><HiPencil className="w-4 h-4 text-blue-500" /></button>
                  <button onClick={() => deleteBatch(b.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><HiTrash className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div><p className="text-xs text-slate-400">Students</p><p className="font-bold text-slate-700 dark:text-slate-200">{b.students}</p></div>
                <div><p className="text-xs text-slate-400">Start</p><p className="font-semibold text-slate-600 dark:text-slate-300 text-sm">{b.startDate}</p></div>
                <div><p className="text-xs text-slate-400">End</p><p className="font-semibold text-slate-600 dark:text-slate-300 text-sm">{b.endDate}</p></div>
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Batch' : 'Add Batch'}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Batch Name</label>
              <input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Course</label>
              <select value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} className="input-field">
                <option value="">Select course</option>
                {courses.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Start Date</label>
                <input type="date" value={form.startDate || ''} onChange={e => setForm({ ...form, startDate: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">End Date</label>
                <input type="date" value={form.endDate || ''} onChange={e => setForm({ ...form, endDate: e.target.value })} className="input-field" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input-field">
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Batch'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}

export function StaffSubjects() {
  const { subjects, courses, teachers, addSubject, updateSubject, deleteSubject } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_SUBJECT)

  const openAdd = () => { setEditing(null); setForm(EMPTY_SUBJECT); setModal(true) }
  const openEdit = (s) => { setEditing(s.id); setForm(s); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateSubject(editing, form) : addSubject(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Subject Management</h1>
            <p className="text-slate-500 text-sm mt-1">{subjects.length} subjects</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Subject</button>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100 dark:border-slate-700">
                {['Code', 'Subject', 'Assigned Teacher', 'Courses', 'Actions'].map(h => (
                  <th key={h} className="table-head px-4 py-3 text-left">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {subjects.map(s => (
                  <tr key={s.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-mono font-semibold text-brand-600 dark:text-brand-400">{s.code}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{s.teacher}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {s.courses.map(c => <span key={c} className="text-xs bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 px-2 py-0.5 rounded-full">{c}</span>)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(s)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><HiPencil className="w-4 h-4 text-blue-500" /></button>
                        <button onClick={() => deleteSubject(s.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><HiTrash className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Subject' : 'Add Subject'}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject Name</label>
                <input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Code</label>
                <input value={form.code || ''} onChange={e => setForm({ ...form, code: e.target.value })} className="input-field" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Assign Teacher</label>
              <select value={form.teacher} onChange={e => setForm({ ...form, teacher: e.target.value })} className="input-field">
                <option value="">Select teacher</option>
                {teachers.map(t => <option key={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Add Subject'}</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}
