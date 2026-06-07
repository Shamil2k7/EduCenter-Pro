import { useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import { HiPhotograph, HiUpload, HiRefresh, HiChevronLeft, HiChevronRight } from 'react-icons/hi'

const INITIAL_SLIDES = [
  { id: 1, title: 'Welcome to EduCenter Pro', subtitle: 'Empowering students to achieve excellence', bg: 'from-brand-600 to-brand-800', emoji: '🎓' },
  { id: 2, title: 'NEET 2025 Batch Open', subtitle: 'Expert faculty · Proven results · Limited seats', bg: 'from-purple-600 to-purple-800', emoji: '🔬' },
  { id: 3, title: 'JEE Advanced Coaching', subtitle: 'Join our top-rated JEE preparation program', bg: 'from-cyan-600 to-cyan-800', emoji: '🚀' },
]

export default function AdminCarousel() {
  const [slides, setSlides] = useState(INITIAL_SLIDES)
  const [active, setActive] = useState(0)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  const openEdit = (s) => { setEditing(s.id); setForm({ title: s.title, subtitle: s.subtitle }) }
  const saveEdit = () => {
    setSlides(prev => prev.map(s => s.id === editing ? { ...s, ...form } : s))
    setEditing(null)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Carousel Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage the homepage hero carousel</p>
        </div>

        {/* Preview */}
        <div className="card overflow-hidden">
          <div className={`bg-gradient-to-br ${slides[active].bg} p-12 text-center text-white relative`}>
            <div className="text-5xl mb-4">{slides[active].emoji}</div>
            <h2 className="font-display text-3xl font-bold mb-2">{slides[active].title}</h2>
            <p className="text-white/80 text-lg">{slides[active].subtitle}</p>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {slides.map((_, i) => (
                <button key={i} onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === active ? 'bg-white w-6' : 'bg-white/40'}`} />
              ))}
            </div>
            <button onClick={() => setActive(a => (a - 1 + slides.length) % slides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
              <HiChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button onClick={() => setActive(a => (a + 1) % slides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
              <HiChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Slide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {slides.map((s, i) => (
            <div key={s.id} className={`card overflow-hidden cursor-pointer border-2 transition-all ${active === i ? 'border-brand-400' : 'border-transparent'}`} onClick={() => setActive(i)}>
              <div className={`bg-gradient-to-br ${s.bg} p-6 text-white text-center`}>
                <div className="text-3xl mb-2">{s.emoji}</div>
                <p className="font-display font-bold text-sm">{s.title}</p>
              </div>
              {editing === s.id ? (
                <div className="p-4 space-y-3">
                  <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                    className="input-field text-sm" placeholder="Title" />
                  <input value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })}
                    className="input-field text-sm" placeholder="Subtitle" />
                  <div className="flex gap-2">
                    <button className="btn-primary text-xs py-1.5 flex-1" onClick={saveEdit}>Save</button>
                    <button className="btn-secondary text-xs py-1.5 flex-1" onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">{s.subtitle}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1 text-xs btn-secondary py-1.5" onClick={() => openEdit(s)}>
                      <HiRefresh className="w-3 h-3" /> Edit Text
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 text-xs btn-secondary py-1.5">
                      <HiUpload className="w-3 h-3" /> Upload Image
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Upload section */}
        <div className="card p-6">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <HiPhotograph className="w-5 h-5 text-brand-500" /> Upload Carousel Images
          </h3>
          <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-10 text-center hover:border-brand-400 transition-colors cursor-pointer">
            <HiUpload className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">Drag & drop images here</p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 5MB each. Recommended: 1920×600px</p>
            <button className="btn-primary mt-4 text-sm">Browse Files</button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
