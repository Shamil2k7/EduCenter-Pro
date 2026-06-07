import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import ProtectedRoute from './routes/ProtectedRoute'

// Auth
import Login from './pages/auth/Login'

// Admin
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminStaff from './pages/admin/AdminStaff'
import AdminFees from './pages/admin/AdminFees'
import AdminCarousel from './pages/admin/AdminCarousel'
import AdminAnnouncements from './pages/admin/AdminAnnouncements'
import { AdminSupport, AdminSettings } from './pages/admin/AdminSupport'

// Staff
import StaffDashboard from './pages/staff/StaffDashboard'
import StaffTeachers from './pages/staff/StaffTeachers'
import StaffStudents from './pages/staff/StaffStudents'
import StaffFees from './pages/staff/StaffFees'
import { StaffCourses, StaffBatches, StaffSubjects } from './pages/staff/StaffCourses'
import { StaffTimetable, StaffExams } from './pages/staff/StaffTimetable'
import StaffAnnouncements from './pages/staff/StaffAnnouncements'

// Teacher
import TeacherHome from './pages/teacher/TeacherHome'
import TeacherTimetable from './pages/teacher/TeacherTimetable'
import TeacherExams from './pages/teacher/TeacherExams'
import TeacherMaterials from './pages/teacher/TeacherMaterials'
import { TeacherStudents, TeacherAnnouncements, TeacherProfile } from './pages/teacher/TeacherOther'

// Student
import StudentHome from './pages/student/StudentHome'
import StudentTimetable from './pages/student/StudentTimetable'
import { StudentTeachers, StudentMaterials, StudentAttendance } from './pages/student/StudentTeachers'
import { StudentFees, StudentExams, StudentEvents, StudentAnnouncements, StudentProfile } from './pages/student/StudentPages'

function RoleRedirect() {
  const stored = localStorage.getItem('edu_user')
  if (stored) {
    const user = JSON.parse(stored)
    return <Navigate to={`/${user.role}`} replace />
  }
  return <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<RoleRedirect />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/staff" element={<ProtectedRoute allowedRoles={['admin']}><AdminStaff /></ProtectedRoute>} />
            <Route path="/admin/fees" element={<ProtectedRoute allowedRoles={['admin']}><AdminFees /></ProtectedRoute>} />
            <Route path="/admin/carousel" element={<ProtectedRoute allowedRoles={['admin']}><AdminCarousel /></ProtectedRoute>} />
            <Route path="/admin/announcements" element={<ProtectedRoute allowedRoles={['admin']}><AdminAnnouncements /></ProtectedRoute>} />
            <Route path="/admin/support" element={<ProtectedRoute allowedRoles={['admin']}><AdminSupport /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSettings /></ProtectedRoute>} />

            {/* Staff Routes */}
            <Route path="/staff" element={<ProtectedRoute allowedRoles={['staff']}><StaffDashboard /></ProtectedRoute>} />
            <Route path="/staff/teachers" element={<ProtectedRoute allowedRoles={['staff']}><StaffTeachers /></ProtectedRoute>} />
            <Route path="/staff/students" element={<ProtectedRoute allowedRoles={['staff']}><StaffStudents /></ProtectedRoute>} />
            <Route path="/staff/fees" element={<ProtectedRoute allowedRoles={['staff']}><StaffFees /></ProtectedRoute>} />
            <Route path="/staff/courses" element={<ProtectedRoute allowedRoles={['staff']}><StaffCourses /></ProtectedRoute>} />
            <Route path="/staff/batches" element={<ProtectedRoute allowedRoles={['staff']}><StaffBatches /></ProtectedRoute>} />
            <Route path="/staff/subjects" element={<ProtectedRoute allowedRoles={['staff']}><StaffSubjects /></ProtectedRoute>} />
            <Route path="/staff/timetable" element={<ProtectedRoute allowedRoles={['staff']}><StaffTimetable /></ProtectedRoute>} />
            <Route path="/staff/exams" element={<ProtectedRoute allowedRoles={['staff']}><StaffExams /></ProtectedRoute>} />
            <Route path="/staff/announcements" element={<ProtectedRoute allowedRoles={['staff']}><StaffAnnouncements /></ProtectedRoute>} />

            {/* Teacher Routes */}
            <Route path="/teacher" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherHome /></ProtectedRoute>} />
            <Route path="/teacher/timetable" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherTimetable /></ProtectedRoute>} />
            <Route path="/teacher/exams" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherExams /></ProtectedRoute>} />
            <Route path="/teacher/materials" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherMaterials /></ProtectedRoute>} />
            <Route path="/teacher/students" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherStudents /></ProtectedRoute>} />
            <Route path="/teacher/announcements" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherAnnouncements /></ProtectedRoute>} />
            <Route path="/teacher/profile" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherProfile /></ProtectedRoute>} />

            {/* Student Routes */}
            <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentHome /></ProtectedRoute>} />
            <Route path="/student/timetable" element={<ProtectedRoute allowedRoles={['student']}><StudentTimetable /></ProtectedRoute>} />
            <Route path="/student/teachers" element={<ProtectedRoute allowedRoles={['student']}><StudentTeachers /></ProtectedRoute>} />
            <Route path="/student/materials" element={<ProtectedRoute allowedRoles={['student']}><StudentMaterials /></ProtectedRoute>} />
            <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={['student']}><StudentAttendance /></ProtectedRoute>} />
            <Route path="/student/fees" element={<ProtectedRoute allowedRoles={['student']}><StudentFees /></ProtectedRoute>} />
            <Route path="/student/exams" element={<ProtectedRoute allowedRoles={['student']}><StudentExams /></ProtectedRoute>} />
            <Route path="/student/events" element={<ProtectedRoute allowedRoles={['student']}><StudentEvents /></ProtectedRoute>} />
            <Route path="/student/announcements" element={<ProtectedRoute allowedRoles={['student']}><StudentAnnouncements /></ProtectedRoute>} />
            <Route path="/student/profile" element={<ProtectedRoute allowedRoles={['student']}><StudentProfile /></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  )
}
