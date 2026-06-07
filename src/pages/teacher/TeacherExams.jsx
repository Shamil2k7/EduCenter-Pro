import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import TeacherLayout from '../../layouts/TeacherLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import { HiPlus, HiPencil, HiTrash, HiCalendar, HiClock } from 'react-icons/hi'

const EMPTY = { name: '', course: '', subject: '', date: '', time: '', duration: '2 hrs', maxMarks: 100, status: 'upcoming' }

export default function TeacherExams() {
  const { exams, addExam, updateExam, deleteExam, courses, subjects } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (e) => { setEditing(e.id); setForm(e); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateExam(editing, form) : addExam(form)
    setModal(false)
  }

  const upcoming = exams.filter(e => e.status === 'upcoming')
  const completed = exams.filter(e => e.status === 'completed')

  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Exam Management</h1>
            <p className="text-slate-500 text-sm mt-1">{upcoming.length} upcoming · {completed.length} completed</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
            <HiPlus className="w-4 h-4" /> Create Exam
          </button>
        </div>

        {upcoming.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 mb-3">Upcoming</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcoming.map(e => (
                <ExamCard key={e.id} exam={e} onEdit={() => openEdit(e)} onDelete={() => deleteExam(e.id)} />
              ))}
            </div>
          </div>
        )}

        {completed.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-slate-500 mb-3">Completed</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-70">
              {completed.map(e => (
                <ExamCard key={e.id} exam={e} onEdit={() => openEdit(e)} onDelete={() => deleteExam(e.id)} />
              ))}
            </div>
          </div>
        )}

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Exam' : 'Create Exam'} size="lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Exam Name</label>
              <input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="e.g. Monthly Test - February" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Course</label>
              <select value={form.course || ''} onChange={e => setForm({ ...form, course: e.target.value })} className="input-field">
                <option value="">Select course</option>
                {courses.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
              <select value={form.subject || ''} onChange={e => setForm({ ...form, subject: e.target.value })} className="input-field">
                <option value="">Select subject</option>
                {subjects.map(s => <option key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Date</label>
              <input type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Time</label>
              <input value={form.time || ''} onChange={e => setForm({ ...form, time: e.target.value })} className="input-field" placeholder="10:00 AM" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Duration</label>
              <input value={form.duration || ''} onChange={e => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="2 hrs" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Max Marks</label>
              <input type="number" value={form.maxMarks || ''} onChange={e => setForm({ ...form, maxMarks: parseInt(e.target.value) })} className="input-field" />
            </div>
          </div>
          <div className="flex gap-3 pt-4 mt-2">
            <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Create Exam'}</button>
            <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
          </div>
        </Modal>
      </div>
    </TeacherLayout>
  )
}

function ExamCard({ exam: e, onEdit, onDelete }) {
  return (
    <div className="card p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 bg-brand-100 dark:bg-brand-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <HiCalendar className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm leading-tight">{e.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{e.course}</p>
          </div>
        </div>
        <Badge color={e.status === 'upcoming' ? 'brand' : 'green'}>{e.status}</Badge>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center my-3 py-3 border-y border-slate-100 dark:border-slate-700">
        <div><p className="text-xs text-slate-400">Date</p><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{e.date}</p></div>
        <div><p className="text-xs text-slate-400">Time</p><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{e.time}</p></div>
        <div><p className="text-xs text-slate-400">Marks</p><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{e.maxMarks}</p></div>
      </div>
      <div className="flex gap-2">
        <button onClick={onEdit} className="flex-1 btn-secondary text-xs py-1.5">✏️ Edit</button>
        <button onClick={onDelete} className="flex-1 btn-danger text-xs py-1.5">🗑 Delete</button>
      </div>
    </div>
  )
}
