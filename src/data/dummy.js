export const USERS = [
  { id: 1, name: 'Admin User', email: 'admin@educenter.com', password: 'admin123', role: 'admin', avatar: 'AU', center: 'EduCenter Pro' },
  { id: 2, name: 'Sarah Johnson', email: 'staff@educenter.com', password: 'staff123', role: 'staff', avatar: 'SJ' },
  { id: 3, name: 'Dr. Priya Nair', email: 'teacher@educenter.com', password: 'teacher123', role: 'teacher', avatar: 'PN', subject: 'Mathematics' },
  { id: 4, name: 'Arjun Kumar', email: 'student@educenter.com', password: 'student123', role: 'student', avatar: 'AK', course: 'Plus Two', batch: '2024-25 June Batch' },
]

export const STUDENTS = [
  { id: 1, name: 'Arjun Kumar', email: 'arjun@mail.com', course: 'Plus Two', batch: '2024-25 June Batch', phone: '9876543210', feeStatus: 'paid', attendance: 92, rollNo: 'S001' },
  { id: 2, name: 'Meera Raj', email: 'meera@mail.com', course: 'NEET', batch: '2024-25 June Batch', phone: '9876543211', feeStatus: 'pending', attendance: 87, rollNo: 'S002' },
  { id: 3, name: 'Vishnu P', email: 'vishnu@mail.com', course: 'Plus One', batch: '2024-25 March Batch', phone: '9876543212', feeStatus: 'paid', attendance: 95, rollNo: 'S003' },
  { id: 4, name: 'Anjali Das', email: 'anjali@mail.com', course: 'JEE', batch: '2024-25 June Batch', phone: '9876543213', feeStatus: 'pending', attendance: 78, rollNo: 'S004' },
  { id: 5, name: 'Rahul Menon', email: 'rahul@mail.com', course: 'Degree', batch: '2023-24 March Batch', phone: '9876543214', feeStatus: 'paid', attendance: 89, rollNo: 'S005' },
  { id: 6, name: 'Sneha Thomas', email: 'sneha@mail.com', course: 'PSC', batch: '2024-25 June Batch', phone: '9876543215', feeStatus: 'paid', attendance: 91, rollNo: 'S006' },
]

export const TEACHERS = [
  { id: 1, name: 'Dr. Priya Nair', email: 'priya@educenter.com', subject: 'Mathematics', phone: '9876500001', qualification: 'M.Sc, B.Ed', experience: '8 years', status: 'active' },
  { id: 2, name: 'Prof. Suresh Kumar', email: 'suresh@educenter.com', subject: 'Physics', phone: '9876500002', qualification: 'M.Sc Physics', experience: '12 years', status: 'active' },
  { id: 3, name: 'Ms. Deepa Mohan', email: 'deepa@educenter.com', subject: 'Chemistry', phone: '9876500003', qualification: 'M.Sc Chemistry', experience: '6 years', status: 'active' },
  { id: 4, name: 'Mr. Arun Joseph', email: 'arun@educenter.com', subject: 'Biology', phone: '9876500004', qualification: 'M.Sc Biology', experience: '9 years', status: 'active' },
  { id: 5, name: 'Ms. Lakshmi V', email: 'lakshmi@educenter.com', subject: 'English', phone: '9876500005', qualification: 'MA English', experience: '5 years', status: 'inactive' },
]

export const STAFF = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@educenter.com', role: 'Coordinator', phone: '9876600001', joinDate: '2022-01-15', status: 'active' },
  { id: 2, name: 'Ravi Pillai', email: 'ravi@educenter.com', role: 'Accountant', phone: '9876600002', joinDate: '2021-06-10', status: 'active' },
  { id: 3, name: 'Nisha K', email: 'nisha@educenter.com', role: 'Receptionist', phone: '9876600003', joinDate: '2023-03-20', status: 'active' },
]

export const COURSES = [
  { id: 1, name: 'Plus One', description: 'Higher Secondary First Year', students: 45, duration: '1 Year', fee: 15000 },
  { id: 2, name: 'Plus Two', description: 'Higher Secondary Second Year', students: 52, duration: '1 Year', fee: 18000 },
  { id: 3, name: 'Degree', description: 'Undergraduate Programs', students: 38, duration: '3 Years', fee: 25000 },
  { id: 4, name: 'PSC', description: 'Public Service Commission Coaching', students: 67, duration: '6 Months', fee: 12000 },
  { id: 5, name: 'NEET', description: 'Medical Entrance Coaching', students: 89, duration: '1 Year', fee: 45000 },
  { id: 6, name: 'JEE', description: 'Engineering Entrance Coaching', students: 73, duration: '1 Year', fee: 42000 },
]

export const BATCHES = [
  { id: 1, name: '2024-25 June Batch', course: 'Plus Two', students: 32, startDate: '2024-06-01', endDate: '2025-03-31', status: 'active' },
  { id: 2, name: '2024-25 March Batch', course: 'Plus One', students: 28, startDate: '2024-03-01', endDate: '2025-02-28', status: 'active' },
  { id: 3, name: '2023-24 March Batch', course: 'Degree', students: 22, startDate: '2023-03-01', endDate: '2024-02-29', status: 'completed' },
  { id: 4, name: '2024-25 NEET Batch', course: 'NEET', students: 45, startDate: '2024-07-01', endDate: '2025-04-30', status: 'active' },
]

export const SUBJECTS = [
  { id: 1, name: 'Mathematics', code: 'MTH', courses: ['Plus One', 'Plus Two', 'JEE'], teacher: 'Dr. Priya Nair' },
  { id: 2, name: 'Physics', code: 'PHY', courses: ['Plus One', 'Plus Two', 'NEET', 'JEE'], teacher: 'Prof. Suresh Kumar' },
  { id: 3, name: 'Chemistry', code: 'CHE', courses: ['Plus One', 'Plus Two', 'NEET', 'JEE'], teacher: 'Ms. Deepa Mohan' },
  { id: 4, name: 'Biology', code: 'BIO', courses: ['Plus One', 'Plus Two', 'NEET'], teacher: 'Mr. Arun Joseph' },
  { id: 5, name: 'English', code: 'ENG', courses: ['Plus One', 'Plus Two', 'Degree'], teacher: 'Ms. Lakshmi V' },
]

export const ANNOUNCEMENTS = [
  { id: 1, title: 'NEET 2025 Mock Test Schedule Released', content: 'The schedule for NEET 2025 mock tests has been released. All NEET students are required to attend. Tests will be held every Saturday from 9 AM to 12 PM.', date: '2025-01-15', author: 'Admin', priority: 'high', target: 'all' },
  { id: 2, title: 'Holiday Notice - Onam Vacation', content: 'The center will remain closed from August 26 to September 5 for Onam vacation. Classes will resume on September 6.', date: '2025-01-12', author: 'Admin', priority: 'medium', target: 'all' },
  { id: 3, title: 'Fee Payment Reminder', content: 'This is a reminder that the second installment of fees is due by January 31. Please ensure timely payment to avoid late charges.', date: '2025-01-10', author: 'Staff', priority: 'medium', target: 'students' },
  { id: 4, title: 'New Study Materials Uploaded', content: 'New study materials for Physics and Chemistry have been uploaded to the portal. Students can access them from the Study Materials section.', date: '2025-01-08', author: 'Teacher', priority: 'low', target: 'students' },
  { id: 5, title: 'Parent-Teacher Meeting', content: 'Parent-teacher meeting scheduled for January 25, 2025 from 10 AM to 2 PM. All parents are requested to attend.', date: '2025-01-05', author: 'Admin', priority: 'high', target: 'all' },
]

export const EXAMS = [
  { id: 1, name: 'Monthly Test - January', course: 'Plus Two', subject: 'Mathematics', date: '2025-01-25', time: '10:00 AM', duration: '2 hrs', maxMarks: 100, status: 'upcoming' },
  { id: 2, name: 'Unit Test 3', course: 'NEET', subject: 'Physics', date: '2025-01-28', time: '9:00 AM', duration: '3 hrs', maxMarks: 180, status: 'upcoming' },
  { id: 3, name: 'Half Yearly Exam', course: 'Plus One', subject: 'All Subjects', date: '2025-02-05', time: '9:00 AM', duration: '3 hrs', maxMarks: 100, status: 'upcoming' },
  { id: 4, name: 'Mock Test 5', course: 'JEE', subject: 'Physics, Chemistry, Maths', date: '2025-01-18', time: '9:00 AM', duration: '3 hrs', maxMarks: 300, status: 'completed' },
]

export const TIMETABLE = {
  Monday: [
    { time: '8:00 - 9:00', subject: 'Mathematics', teacher: 'Dr. Priya Nair', room: 'A1' },
    { time: '9:00 - 10:00', subject: 'Physics', teacher: 'Prof. Suresh Kumar', room: 'A1' },
    { time: '10:30 - 11:30', subject: 'Chemistry', teacher: 'Ms. Deepa Mohan', room: 'Lab 1' },
    { time: '11:30 - 12:30', subject: 'English', teacher: 'Ms. Lakshmi V', room: 'A1' },
  ],
  Tuesday: [
    { time: '8:00 - 9:00', subject: 'Biology', teacher: 'Mr. Arun Joseph', room: 'Lab 2' },
    { time: '9:00 - 10:00', subject: 'Mathematics', teacher: 'Dr. Priya Nair', room: 'A1' },
    { time: '10:30 - 11:30', subject: 'Physics', teacher: 'Prof. Suresh Kumar', room: 'A2' },
    { time: '11:30 - 12:30', subject: 'Chemistry', teacher: 'Ms. Deepa Mohan', room: 'Lab 1' },
  ],
  Wednesday: [
    { time: '8:00 - 9:00', subject: 'English', teacher: 'Ms. Lakshmi V', room: 'A1' },
    { time: '9:00 - 10:00', subject: 'Biology', teacher: 'Mr. Arun Joseph', room: 'Lab 2' },
    { time: '10:30 - 11:30', subject: 'Mathematics', teacher: 'Dr. Priya Nair', room: 'A1' },
    { time: '11:30 - 12:30', subject: 'Physics', teacher: 'Prof. Suresh Kumar', room: 'A2' },
  ],
  Thursday: [
    { time: '8:00 - 9:00', subject: 'Chemistry', teacher: 'Ms. Deepa Mohan', room: 'Lab 1' },
    { time: '9:00 - 10:00', subject: 'English', teacher: 'Ms. Lakshmi V', room: 'A1' },
    { time: '10:30 - 11:30', subject: 'Biology', teacher: 'Mr. Arun Joseph', room: 'Lab 2' },
    { time: '11:30 - 12:30', subject: 'Mathematics', teacher: 'Dr. Priya Nair', room: 'A1' },
  ],
  Friday: [
    { time: '8:00 - 9:00', subject: 'Physics', teacher: 'Prof. Suresh Kumar', room: 'A2' },
    { time: '9:00 - 10:00', subject: 'Chemistry', teacher: 'Ms. Deepa Mohan', room: 'Lab 1' },
    { time: '10:30 - 11:30', subject: 'English', teacher: 'Ms. Lakshmi V', room: 'A1' },
    { time: '11:30 - 12:30', subject: 'Biology', teacher: 'Mr. Arun Joseph', room: 'Lab 2' },
  ],
  Saturday: [
    { time: '9:00 - 11:00', subject: 'Mock Test / Revision', teacher: 'All Teachers', room: 'Hall' },
    { time: '11:30 - 12:30', subject: 'Doubt Clearing', teacher: 'Dr. Priya Nair', room: 'A1' },
  ],
}

export const FEE_RECORDS = [
  { id: 1, student: 'Arjun Kumar', course: 'Plus Two', amount: 18000, paid: 18000, pending: 0, lastPaid: '2025-01-05', status: 'paid' },
  { id: 2, student: 'Meera Raj', course: 'NEET', amount: 45000, paid: 22500, pending: 22500, lastPaid: '2024-12-10', status: 'pending' },
  { id: 3, student: 'Vishnu P', course: 'Plus One', amount: 15000, paid: 15000, pending: 0, lastPaid: '2025-01-02', status: 'paid' },
  { id: 4, student: 'Anjali Das', course: 'JEE', amount: 42000, paid: 21000, pending: 21000, lastPaid: '2024-11-15', status: 'pending' },
  { id: 5, student: 'Rahul Menon', course: 'Degree', amount: 25000, paid: 25000, pending: 0, lastPaid: '2025-01-08', status: 'paid' },
  { id: 6, student: 'Sneha Thomas', course: 'PSC', amount: 12000, paid: 12000, pending: 0, lastPaid: '2024-12-28', status: 'paid' },
]

export const STUDY_MATERIALS = [
  { id: 1, title: 'Calculus - Chapter 5 Notes', subject: 'Mathematics', type: 'pdf', size: '2.4 MB', uploadedBy: 'Dr. Priya Nair', date: '2025-01-14', downloads: 34 },
  { id: 2, title: 'Thermodynamics Complete Guide', subject: 'Physics', type: 'pdf', size: '5.1 MB', uploadedBy: 'Prof. Suresh Kumar', date: '2025-01-12', downloads: 56 },
  { id: 3, title: 'Organic Chemistry Reactions', subject: 'Chemistry', type: 'pdf', size: '3.8 MB', uploadedBy: 'Ms. Deepa Mohan', date: '2025-01-10', downloads: 48 },
  { id: 4, title: 'Cell Biology Diagrams', subject: 'Biology', type: 'image', size: '1.2 MB', uploadedBy: 'Mr. Arun Joseph', date: '2025-01-08', downloads: 29 },
  { id: 5, title: 'Grammar Rules Revision', subject: 'English', type: 'pdf', size: '0.9 MB', uploadedBy: 'Ms. Lakshmi V', date: '2025-01-06', downloads: 22 },
]

export const EVENTS = [
  { id: 1, title: 'Annual Science Exhibition', date: '2025-02-10', time: '10:00 AM', venue: 'Main Hall', description: 'Annual science project exhibition for all students.' },
  { id: 2, title: 'Sports Day', date: '2025-02-22', time: '9:00 AM', venue: 'Ground', description: 'Annual sports day with various events and competitions.' },
  { id: 3, title: 'Results Day - Mock Test 5', date: '2025-01-20', time: '11:00 AM', venue: 'Class Rooms', description: 'Mock test 5 results announcement.' },
]

export const ATTENDANCE = [
  { date: '2025-01-01', status: 'present' },
  { date: '2025-01-02', status: 'present' },
  { date: '2025-01-03', status: 'absent' },
  { date: '2025-01-06', status: 'present' },
  { date: '2025-01-07', status: 'present' },
  { date: '2025-01-08', status: 'present' },
  { date: '2025-01-09', status: 'present' },
  { date: '2025-01-10', status: 'absent' },
  { date: '2025-01-13', status: 'present' },
  { date: '2025-01-14', status: 'present' },
]

export const CHART_DATA = {
  feeCollection: [
    { month: 'Aug', collected: 185000, pending: 42000 },
    { month: 'Sep', collected: 220000, pending: 35000 },
    { month: 'Oct', collected: 198000, pending: 52000 },
    { month: 'Nov', collected: 243000, pending: 28000 },
    { month: 'Dec', collected: 210000, pending: 38000 },
    { month: 'Jan', collected: 265000, pending: 45000 },
  ],
  studentGrowth: [
    { month: 'Aug', students: 280 },
    { month: 'Sep', students: 310 },
    { month: 'Oct', students: 345 },
    { month: 'Nov', students: 368 },
    { month: 'Dec', students: 352 },
    { month: 'Jan', students: 384 },
  ],
  courseDistribution: [
    { name: 'NEET', value: 89, color: '#6366F1' },
    { name: 'JEE', value: 73, color: '#8B5CF6' },
    { name: 'Plus Two', value: 52, color: '#06B6D4' },
    { name: 'PSC', value: 67, color: '#10B981' },
    { name: 'Plus One', value: 45, color: '#F59E0B' },
    { name: 'Degree', value: 38, color: '#EF4444' },
  ],
}
