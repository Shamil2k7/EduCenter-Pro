import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import StaffLayout from '../../layouts/StaffLayout'
import Modal from '../../components/common/Modal'
import Badge from '../../components/common/Badge'
import { TIMETABLE } from '../../data/dummy'
import { HiPlus, HiPencil, HiTrash, HiCalendar } from 'react-icons/hi'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const SUBJECT_COLORS = {
  Mathematics: 'bg-brand-100 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800',
  Physics: 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  Chemistry: 'bg-cyan-100 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
  Biology: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  English: 'bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
}

export function StaffTimetable() {
  const [activeDay, setActiveDay] = useState('Monday')

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Timetable Management</h1>
          <p className="text-slate-500 text-sm mt-1">Weekly class schedule for Plus Two</p>
        </div>

        {/* Day selector */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {DAYS.map(day => (
            <button key={day} onClick={() => setActiveDay(day)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0 ${activeDay === day ? 'bg-brand-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:border-brand-300'}`}>
              {day}
            </button>
          ))}
        </div>

        {/* Schedule */}
        <div className="space-y-3">
          {(TIMETABLE[activeDay] || []).map((slot, i) => (
            <div key={i} className={`border rounded-2xl p-4 ${SUBJECT_COLORS[slot.subject] || 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600'} animate-slide-up`} style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">{slot.subject}</p>
                  <p className="text-xs opacity-70 mt-0.5">{slot.teacher}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">{slot.time}</p>
                  <p className="text-xs opacity-70">Room {slot.room}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full week grid for desktop */}
        <div className="card p-5 overflow-x-auto">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Weekly Overview</h3>
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                <th className="table-head py-2 pr-3 text-left w-28">Time</th>
                {DAYS.map(d => <th key={d} className="table-head py-2 px-2 text-center">{d.slice(0, 3)}</th>)}
              </tr>
            </thead>
            <tbody>
              {['8:00 - 9:00', '9:00 - 10:00', '10:30 - 11:30', '11:30 - 12:30'].map(time => (
                <tr key={time} className="border-b border-slate-50 dark:border-slate-700/50">
                  <td className="py-2 pr-3 text-slate-500 font-medium">{time}</td>
                  {DAYS.map(day => {
                    const slot = TIMETABLE[day]?.find(s => s.time === time)
                    return (
                      <td key={day} className="py-2 px-1 text-center">
                        {slot ? (
                          <span className={`inline-block px-2 py-1 rounded-lg text-[10px] font-semibold ${SUBJECT_COLORS[slot.subject] || 'bg-slate-100 text-slate-600'}`}>
                            {slot.subject.split(' ')[0]}
                          </span>
                        ) : <span className="text-slate-200 dark:text-slate-700">—</span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </StaffLayout>
  )
}

const EMPTY_EXAM = { name: '', course: '', subject: '', date: '', time: '', duration: '2 hrs', maxMarks: 100, status: 'upcoming' }

export function StaffExams() {
  const { exams, addExam, updateExam, deleteExam, courses, subjects } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_EXAM)

  const openAdd = () => { setEditing(null); setForm(EMPTY_EXAM); setModal(true) }
  const openEdit = (e) => { setEditing(e.id); setForm(e); setModal(true) }
  const handleSave = () => {
    if (!form.name) return
    editing ? updateExam(editing, form) : addExam(form)
    setModal(false)
  }

  return (
    <StaffLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Exam Management</h1>
            <p className="text-slate-500 text-sm mt-1">{exams.length} exams scheduled</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Exam</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exams.map(e => (
            <div key={e.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/20 rounded-xl flex items-center justify-center">
                    <HiCalendar className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-white text-sm">{e.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{e.course} · {e.subject}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-slate-400">📅 {e.date}</span>
                      <span className="text-xs text-slate-400">⏰ {e.time}</span>
                      <span className="text-xs text-slate-400">⏱ {e.duration}</span>
                    </div>
                  </div>
                </div>
                <Badge color={e.status === 'upcoming' ? 'brand' : 'green'}>{e.status}</Badge>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Max Marks: {e.maxMarks}</span>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(e)} className="p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><HiPencil className="w-4 h-4 text-blue-500" /></button>
                  <button onClick={() => deleteExam(e.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><HiTrash className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Exam' : 'Schedule Exam'} size="lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Exam Name</label>
              <input value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Course</label>
              <select value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} className="input-field">
                <option value="">Select</option>
                {courses.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
              <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input-field">
                <option value="">Select</option>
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
            <button className="btn-primary flex-1" onClick={handleSave}>{editing ? 'Update' : 'Schedule'}</button>
            <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
          </div>
        </Modal>
      </div>
    </StaffLayout>
  )
}
