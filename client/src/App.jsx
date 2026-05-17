import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/common/ProtectedRoute'
import Layout from './components/layout/Layout'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Home from './pages/Home'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import DoctorsList from './pages/admin/DoctorsList'
import PatientsList from './pages/admin/PatientsList'
import AllAppointments from './pages/admin/AllAppointments'

// Doctor Pages
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import DoctorAppointments from './pages/doctor/DoctorAppointments'

// Patient Pages
import PatientDashboard from './pages/patient/PatientDashboard'
import BookAppointment from './pages/patient/BookAppointment.jsx'
import MyAppointments from './pages/patient/MyAppointments'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          {/* Admin Routes */}
          <Route path="admin" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="admin/doctors" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DoctorsList />
            </ProtectedRoute>
          } />
          <Route path="admin/patients" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <PatientsList />
            </ProtectedRoute>
          } />
          <Route path="admin/appointments" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AllAppointments />
            </ProtectedRoute>
          } />
          
          {/* Doctor Routes */}
          <Route path="doctor" element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <DoctorDashboard />
            </ProtectedRoute>
          } />
          <Route path="doctor/appointments" element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <DoctorAppointments />
            </ProtectedRoute>
          } />
          
          {/* Patient Routes */}
          <Route path="patient" element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <PatientDashboard />
            </ProtectedRoute>
          } />
          <Route path="patient/book" element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <BookAppointment />
            </ProtectedRoute>
          } />
          <Route path="patient/appointments" element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <MyAppointments />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App