import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axios from '../../utils/axios'

const PatientDashboard = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('/appointments/me')
      setAppointments(response.data)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'CONFIRMED': return 'bg-green-100 text-green-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const upcomingAppointments = appointments
    .filter(apt => new Date(apt.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))

  const stats = {
    total: appointments.length,
    upcoming: upcomingAppointments.length,
    confirmed: appointments.filter(a => a.status === 'CONFIRMED').length,
    pending: appointments.filter(a => a.status === 'PENDING').length
  }

  const nextAppointment = upcomingAppointments[0]

  if (loading) return <div className="text-center py-8">Loading...</div>

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="text-gray-600 mt-1">Manage your appointments and healthcare journey</p>
      </div>

      {nextAppointment && (
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-1">Your Next Appointment</p>
          <h3 className="text-xl font-bold mb-2">{nextAppointment.doctor?.user?.name}</h3>
          <p>📅 {new Date(nextAppointment.date).toLocaleString()}</p>
          <div className="mt-4">
            <Link to="/patient/appointments" className="inline-block px-4 py-2 bg-white text-blue-600 rounded">
              View Details →
            </Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Total</div>
          <div className="text-2xl font-bold">{stats.total}</div>
        </div>
        <div className="bg-purple-50 p-4 rounded shadow">
          <div className="text-purple-600 text-sm">Upcoming</div>
          <div className="text-2xl font-bold text-purple-700">{stats.upcoming}</div>
        </div>
        <div className="bg-green-50 p-4 rounded shadow">
          <div className="text-green-600 text-sm">Confirmed</div>
          <div className="text-2xl font-bold text-green-700">{stats.confirmed}</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded shadow">
          <div className="text-yellow-600 text-sm">Pending</div>
          <div className="text-2xl font-bold text-yellow-700">{stats.pending}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/patient/book" className="bg-green-600 text-white p-6 rounded shadow text-center hover:bg-green-700">
          <div className="text-3xl mb-2">📝</div>
          <h3 className="text-xl font-bold">Book New Appointment</h3>
        </Link>
        <Link to="/patient/appointments" className="bg-blue-600 text-white p-6 rounded shadow text-center hover:bg-blue-700">
          <div className="text-3xl mb-2">📅</div>
          <h3 className="text-xl font-bold">View Appointments</h3>
        </Link>
      </div>
    </div>
  )
}

export default PatientDashboard