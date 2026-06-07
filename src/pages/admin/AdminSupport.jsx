import { useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import { HiQuestionMarkCircle, HiChatAlt, HiTicket, HiChevronDown, HiChevronUp } from 'react-icons/hi'

const FAQS = [
  { q: 'How do I reset a student\'s password?', a: 'Go to Students > select student > Actions > Reset Password. An email will be sent automatically.' },
  { q: 'How to add a new batch?', a: 'Navigate to Staff > Batches > Add Batch. Fill in the details and assign students.' },
  { q: 'How to generate fee reports?', a: 'Go to Fee Management > Reports tab to download PDF or Excel reports for any date range.' },
  { q: 'Can I bulk import students?', a: 'Yes! Use the Import button in Students section to upload a CSV file with student data.' },
  { q: 'How to configure timetable?', a: 'Go to Staff > Timetable > Create New. Assign subjects, teachers, and time slots.' },
]

export function AdminSupport() {
  const [open, setOpen] = useState(null)
  const [ticket, setTicket] = useState({ subject: '', message: '' })
  const [sent, setSent] = useState(false)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Help & Support</h1>
          <p className="text-slate-500 text-sm mt-1">Get help from our support team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact */}
          <div className="card p-6">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <HiChatAlt className="w-5 h-5 text-brand-500" /> Contact Support
            </h3>
            {sent ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">✅</div>
                <p className="font-semibold text-slate-800 dark:text-white">Message Sent!</p>
                <p className="text-slate-500 text-sm mt-1">We'll get back to you within 24 hours.</p>
                <button className="btn-secondary mt-4 text-sm" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
                  <input value={ticket.subject} onChange={e => setTicket({ ...ticket, subject: e.target.value })}
                    className="input-field" placeholder="What do you need help with?" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
                  <textarea value={ticket.message} onChange={e => setTicket({ ...ticket, message: e.target.value })}
                    rows={5} className="input-field resize-none" placeholder="Describe your issue in detail..." />
                </div>
                <button className="btn-primary w-full" onClick={() => setSent(true)}>Send Message</button>
              </div>
            )}
          </div>

          {/* Support Tickets */}
          <div className="card p-6">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <HiTicket className="w-5 h-5 text-purple-500" /> Support Tickets
            </h3>
            <div className="space-y-3">
              {[
                { id: 'TKT001', subject: 'Unable to export fee report', status: 'resolved', date: '2025-01-10' },
                { id: 'TKT002', subject: 'Timetable not syncing on mobile', status: 'open', date: '2025-01-13' },
                { id: 'TKT003', subject: 'Student count mismatch', status: 'in-progress', date: '2025-01-14' },
              ].map(t => (
                <div key={t.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.subject}</p>
                    <p className="text-xs text-slate-400">{t.id} · {t.date}</p>
                  </div>
                  <span className={`badge text-xs ${t.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' : t.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="card p-6">
          <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <HiQuestionMarkCircle className="w-5 h-5 text-cyan-500" /> Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden">
                <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors text-left"
                  onClick={() => setOpen(open === i ? null : i)}>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{faq.q}</span>
                  {open === i ? <HiChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" /> : <HiChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                </button>
                {open === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export function AdminSettings() {
  const [profile, setProfile] = useState({ centerName: 'EduCenter Pro', address: 'Kozhikode, Kerala', phone: '0495-123456', email: 'info@educenter.com', website: 'www.educenter.com' })
  const [saved, setSaved] = useState(false)

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your center profile and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Logo Upload */}
          <div className="card p-6 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-brand-500 to-brand-700 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-4xl">🎓</span>
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-white mb-1">Center Logo</h3>
            <p className="text-xs text-slate-400 mb-4">PNG, JPG up to 2MB</p>
            <button className="btn-secondary w-full text-sm">Upload Logo</button>
          </div>

          {/* Center Info */}
          <div className="card p-6 lg:col-span-2">
            <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Center Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ['Center Name', 'centerName'],
                ['Phone', 'phone'],
                ['Email', 'email'],
                ['Website', 'website'],
              ].map(([label, field]) => (
                <div key={field}>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                  <input value={profile[field]} onChange={e => setProfile({ ...profile, [field]: e.target.value })}
                    className="input-field" />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Address</label>
                <textarea value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })}
                  rows={2} className="input-field resize-none" />
              </div>
            </div>
            <button onClick={handleSave} className={`mt-5 btn-primary ${saved ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}>
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
