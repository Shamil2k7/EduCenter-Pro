import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import TeacherLayout from '../../layouts/TeacherLayout'
import Modal from '../../components/common/Modal'
import { HiUpload, HiTrash, HiDocumentText, HiPhotograph, HiDownload, HiPlus } from 'react-icons/hi'

const FILE_ICONS = {
  pdf: { icon: <HiDocumentText className="w-6 h-6" />, color: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400' },
  image: { icon: <HiPhotograph className="w-6 h-6" />, color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' },
  doc: { icon: <HiDocumentText className="w-6 h-6" />, color: 'bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' },
}

export default function TeacherMaterials() {
  const { materials, addMaterial, deleteMaterial, subjects } = useApp()
  const [modal, setModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState({ title: '', subject: '', type: 'pdf', size: '1.0 MB' })

  const filtered = materials.filter(m => filter === 'all' || m.type === filter)

  const handleUpload = () => {
    if (!form.title) return
    addMaterial({ ...form, uploadedBy: 'Dr. Priya Nair', date: new Date().toISOString().split('T')[0], downloads: 0 })
    setModal(false)
    setForm({ title: '', subject: '', type: 'pdf', size: '1.0 MB' })
  }

  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Study Materials</h1>
            <p className="text-slate-500 text-sm mt-1">{materials.length} files uploaded</p>
          </div>
          <button className="btn-primary flex items-center gap-2" onClick={() => setModal(true)}>
            <HiPlus className="w-4 h-4" /> Upload Material
          </button>
        </div>

        {/* Upload Drop Zone */}
        <div
          className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center hover:border-brand-400 dark:hover:border-brand-500 transition-colors cursor-pointer group"
          onClick={() => setModal(true)}
        >
          <div className="w-14 h-14 bg-brand-50 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-100 transition-colors">
            <HiUpload className="w-7 h-7 text-brand-500" />
          </div>
          <p className="font-semibold text-slate-700 dark:text-slate-300">Drag & drop files here</p>
          <p className="text-sm text-slate-400 mt-1">or <span className="text-brand-600 dark:text-brand-400 font-medium">click to browse</span></p>
          <p className="text-xs text-slate-300 dark:text-slate-600 mt-2">PDF, Images, DOCX — up to 20MB</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {['all', 'pdf', 'image', 'doc'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all ${filter === f ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(m => {
            const fi = FILE_ICONS[m.type] || FILE_ICONS.doc
            return (
              <div key={m.id} className="card p-4 flex items-start gap-3 hover:shadow-md transition-shadow group">
                <div className={`w-12 h-12 ${fi.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  {fi.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-white text-sm truncate">{m.title}</p>
                  <p className="text-xs text-brand-600 dark:text-brand-400 mt-0.5">{m.subject}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                    <span>{m.size}</span>
                    <span>{m.date}</span>
                    <span className="flex items-center gap-1"><HiDownload className="w-3 h-3" />{m.downloads}</span>
                  </div>
                </div>
                <button onClick={() => deleteMaterial(m.id)}
                  className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                  <HiTrash className="w-4 h-4 text-red-500" />
                </button>
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12">
              <HiDocumentText className="w-10 h-10 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
              <p className="text-slate-400">No materials found</p>
            </div>
          )}
        </div>

        <Modal isOpen={modal} onClose={() => setModal(false)} title="Upload Study Material">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                className="input-field" placeholder="e.g. Calculus Chapter 5 Notes" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
              <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input-field">
                <option value="">Select subject</option>
                {subjects.map(s => <option key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">File Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['pdf','image','doc'].map(t => (
                  <button key={t} onClick={() => setForm({ ...form, type: t })}
                    className={`py-2 rounded-xl text-sm font-semibold uppercase border-2 transition-all ${form.type === t ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-slate-200 dark:border-slate-600 text-slate-500'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-6 text-center cursor-pointer hover:border-brand-400 transition-colors">
              <HiUpload className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-500">Click to select file</p>
            </div>
            <div className="flex gap-3 pt-1">
              <button className="btn-primary flex-1" onClick={handleUpload}>Upload</button>
              <button className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      </div>
    </TeacherLayout>
  )
}
