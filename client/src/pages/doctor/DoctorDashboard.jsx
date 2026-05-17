import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axios from '../../utils/axios'

const DoctorDashboard = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('/appointments/doctor')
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

  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.date).toDateString()
    const today = new Date().toDateString()
    return aptDate === today
  })

  const stats = {
    total: appointments.length,
    today: todayAppointments.length,
    confirmed: appointments.filter(a => a.status === 'CONFIRMED').length,
    pending: appointments.filter(a => a.status === 'PENDING').length,
    cancelled: appointments.filter(a => a.status === 'CANCELLED').length
  }

  if (loading) return <div className="text-center py-8">Loading...</div>

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Welcome, Dr. {user?.name?.replace('Dr. ', '')}</h1>
        <p className="text-gray-600 mt-1">Here's your practice overview for today</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-gray-500 text-sm">Total</div>
          <div className="text-2xl font-bold">{stats.total}</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg shadow">
          <div className="text-blue-600 text-sm">Today</div>
          <div className="text-2xl font-bold text-blue-700">{stats.today}</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow">
          <div className="text-green-600 text-sm">Confirmed</div>
          <div className="text-2xl font-bold text-green-700">{stats.confirmed}</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg shadow">
          <div className="text-yellow-600 text-sm">Pending</div>
          <div className="text-2xl font-bold text-yellow-700">{stats.pending}</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg shadow">
          <div className="text-red-600 text-sm">Cancelled</div>
          <div className="text-2xl font-bold text-red-700">{stats.cancelled}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Today's Appointments</h2>
        </div>
        <div className="p-4">
          {todayAppointments.length > 0 ? (
            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div key={apt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">{apt.patient?.user?.name}</div>
                    <div className="text-sm text-gray-500">
                      {new Date(apt.date).toLocaleTimeString()}
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(apt.status)}`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No appointments today</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard