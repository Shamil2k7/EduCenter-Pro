import { createContext, useContext, useState } from 'react'
import { STUDENTS, TEACHERS, STAFF, COURSES, BATCHES, SUBJECTS, ANNOUNCEMENTS, EXAMS, STUDY_MATERIALS, FEE_RECORDS } from '../data/dummy'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [students, setStudents] = useState(STUDENTS)
  const [teachers, setTeachers] = useState(TEACHERS)
  const [staff, setStaff] = useState(STAFF)
  const [courses, setCourses] = useState(COURSES)
  const [batches, setBatches] = useState(BATCHES)
  const [subjects, setSubjects] = useState(SUBJECTS)
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS)
  const [exams, setExams] = useState(EXAMS)
  const [materials, setMaterials] = useState(STUDY_MATERIALS)
  const [fees, setFees] = useState(FEE_RECORDS)

  const addItem = (setter) => (item) => setter(prev => [...prev, { ...item, id: Date.now() }])
  const updateItem = (setter) => (id, updates) => setter(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i))
  const deleteItem = (setter) => (id) => setter(prev => prev.filter(i => i.id !== id))

  return (
    <AppContext.Provider value={{
      students, teachers, staff, courses, batches, subjects, announcements, exams, materials, fees,
      addStudent: addItem(setStudents), updateStudent: updateItem(setStudents), deleteStudent: deleteItem(setStudents),
      addTeacher: addItem(setTeachers), updateTeacher: updateItem(setTeachers), deleteTeacher: deleteItem(setTeachers),
      addStaff: addItem(setStaff), updateStaff: updateItem(setStaff), deleteStaff: deleteItem(setStaff),
      addCourse: addItem(setCourses), updateCourse: updateItem(setCourses), deleteCourse: deleteItem(setCourses),
      addBatch: addItem(setBatches), updateBatch: updateItem(setBatches), deleteBatch: deleteItem(setBatches),
      addSubject: addItem(setSubjects), updateSubject: updateItem(setSubjects), deleteSubject: deleteItem(setSubjects),
      addAnnouncement: addItem(setAnnouncements), updateAnnouncement: updateItem(setAnnouncements), deleteAnnouncement: deleteItem(setAnnouncements),
      addExam: addItem(setExams), updateExam: updateItem(setExams), deleteExam: deleteItem(setExams),
      addMaterial: addItem(setMaterials), deleteMaterial: deleteItem(setMaterials),
      updateFee: updateItem(setFees),
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
