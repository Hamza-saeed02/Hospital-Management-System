import { useState, useEffect } from 'react'
import axios from '../../utils/axios'

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('/appointments')
      setAppointments(response.data)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'CONFIRMED':
        return 'bg-green-100 text-green-800'
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleUpdateStatus = async (id, newStatus) => {
    if (window.confirm(`Change appointment status to ${newStatus}?`)) {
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

  const stats = {
    total: appointments.length,
    confirmed: appointments.filter(a => a.status === 'CONFIRMED').length,
    pending: appointments.filter(a => a.status === 'PENDING').length,
    cancelled: appointments.filter(a => a.status === 'CANCELLED').length
  }

  if (loading) return <div className="text-center py-8">Loading...</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Appointments</h1>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Total</div>
          <div className="text-2xl font-bold">{stats.total}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Confirmed</div>
          <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Pending</div>
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Cancelled</div>
          <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border rounded"
        >
          <option value="ALL">All Status</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="PENDING">Pending</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Patient</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Doctor</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date & Time</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredAppointments.map((apt) => (
              <tr key={apt.id}>
                <td className="px-4 py-3">{apt.patient?.user?.name || 'Patient'}</td>
                <td className="px-4 py-3">{apt.doctor?.user?.name || 'Doctor'}</td>
                <td className="px-4 py-3">
                  {new Date(apt.date).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(apt.status)}`}>
                    {apt.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {apt.status !== 'CONFIRMED' && (
                    <button
                      onClick={() => handleUpdateStatus(apt.id, 'CONFIRMED')}
                      className="text-green-600 hover:text-green-800 mr-2"
                    >
                      Confirm
                    </button>
                  )}
                  {apt.status !== 'CANCELLED' && (
                    <button
                      onClick={() => handleUpdateStatus(apt.id, 'CANCELLED')}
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

export default AllAppointments