import { useState, useEffect } from 'react'
import axios from '../../utils/axios'

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [filterStatus, setFilterStatus] = useState('ALL')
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

  const handleUpdateStatus = async (id, newStatus) => {
    if (window.confirm(`Update appointment status to ${newStatus}?`)) {
      try {
        await axios.patch(`/appointments/${id}`, { status: newStatus })
        fetchAppointments()
      } catch (error) {
        console.error('Error updating status:', error)
        alert('Failed to update status')
      }
    }
  }

  const filteredAppointments = appointments.filter(apt => {
    if (filterStatus === 'ALL') return true
    return apt.status === filterStatus
  })

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) return <div className="text-center py-8">Loading...</div>

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Appointments</h1>
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="ALL">All Status</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="PENDING">Pending</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Patient</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Date & Time</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredAppointments.map((appointment) => (
              <tr key={appointment.id}>
                <td className="px-6 py-4">
                  {appointment.patient?.user?.name || 'Patient'}
                </td>
                <td className="px-6 py-4">{formatDate(appointment.date)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {appointment.status !== 'CONFIRMED' && (
                    <button
                      onClick={() => handleUpdateStatus(appointment.id, 'CONFIRMED')}
                      className="text-green-600 hover:text-green-800 mr-2"
                    >
                      Confirm
                    </button>
                  )}
                  {appointment.status !== 'CANCELLED' && (
                    <button
                      onClick={() => handleUpdateStatus(appointment.id, 'CANCELLED')}
                      className="text-red-600 hover:text-red-800"
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DoctorAppointments