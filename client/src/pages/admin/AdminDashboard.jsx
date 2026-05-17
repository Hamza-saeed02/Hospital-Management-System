import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from '../../utils/axios'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    pendingAppointments: 0
  })
  const [showAddDoctor, setShowAddDoctor] = useState(false)
  const [showAddAdmin, setShowAddAdmin] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    email: '',
    password: 'password123',
    specialization: '',
    phone: ''
  })
  
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: 'password123'
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const doctorsRes = await axios.get('/doctors')
      const patientsRes = await axios.get('/patients')
      const appointmentsRes = await axios.get('/appointments')
      
      setStats({
        totalDoctors: doctorsRes.data.length,
        totalPatients: patientsRes.data.length,
        totalAppointments: appointmentsRes.data.length,
        pendingAppointments: appointmentsRes.data.filter(a => a.status === 'PENDING').length
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleAddDoctor = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    try {
      await axios.post('/doctors', newDoctor)
      setMessage('✅ Doctor added successfully!')
      setShowAddDoctor(false)
      setNewDoctor({ name: '', email: '', password: 'password123', specialization: '', phone: '' })
      fetchStats()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Error: ' + (error.response?.data?.error || 'Failed to add doctor'))
    } finally {
      setLoading(false)
    }
  }

  const handleAddAdmin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    try {
      await axios.post('/auth/create-admin', newAdmin)
      setMessage('✅ Admin added successfully!')
      setShowAddAdmin(false)
      setNewAdmin({ name: '', email: '', password: 'password123' })
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Error: ' + (error.response?.data?.error || 'Failed to add admin'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-3">
          <Link 
            to="/admin/doctors"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Manage Doctors
          </Link>
          <Link 
            to="/admin/patients"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Manage Patients
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">👨‍⚕️</div>
          <div className="text-2xl font-bold">{stats.totalDoctors}</div>
          <div className="text-gray-600">Total Doctors</div>
          <button 
            onClick={() => setShowAddDoctor(true)}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800"
          >
            + Add New Doctor
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">🧑</div>
          <div className="text-2xl font-bold">{stats.totalPatients}</div>
          <div className="text-gray-600">Total Patients</div>
          <div className="mt-2 text-sm text-gray-500">
            Patients self-register
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📅</div>
          <div className="text-2xl font-bold">{stats.totalAppointments}</div>
          <div className="text-gray-600">Total Appointments</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">⏳</div>
          <div className="text-2xl font-bold">{stats.pendingAppointments}</div>
          <div className="text-gray-600">Pending Approvals</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
          <h3 className="text-xl font-bold mb-2">Quick Add Doctor</h3>
          <p className="text-blue-100 mb-4">Add a new doctor to the system</p>
          <button 
            onClick={() => setShowAddDoctor(true)}
            className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-blue-50"
          >
            + Add Doctor
          </button>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow p-6 text-white">
          <h3 className="text-xl font-bold mb-2">Add Admin User</h3>
          <p className="text-purple-100 mb-4">Create additional admin accounts</p>
          <button 
            onClick={() => setShowAddAdmin(true)}
            className="px-4 py-2 bg-white text-purple-600 rounded hover:bg-purple-50"
          >
            + Add Admin
          </button>
        </div>
      </div>

      {/* Add Doctor Modal */}
      {showAddDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-semibold">Add New Doctor</h2>
              <button 
                onClick={() => setShowAddDoctor(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Full Name *"
                value={newDoctor.name}
                onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <input
                type="email"
                placeholder="Email *"
                value={newDoctor.email}
                onChange={(e) => setNewDoctor({...newDoctor, email: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <input
                type="text"
                placeholder="Specialization *"
                value={newDoctor.specialization}
                onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <input
                type="text"
                placeholder="Phone"
                value={newDoctor.phone}
                onChange={(e) => setNewDoctor({...newDoctor, phone: e.target.value})}
                className="w-full px-3 py-2 border rounded"
              />
              <div className="text-xs text-gray-500">
                Default password will be: password123
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  {loading ? 'Adding...' : 'Add Doctor'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddDoctor(false)}
                  className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Admin Modal */}
      {showAddAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-semibold">Add New Admin</h2>
              <button 
                onClick={() => setShowAddAdmin(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddAdmin} className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Full Name *"
                value={newAdmin.name}
                onChange={(e) => setNewAdmin({...newAdmin, name: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <input
                type="email"
                placeholder="Email *"
                value={newAdmin.email}
                onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={newAdmin.password}
                onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                className="w-full px-3 py-2 border rounded"
              />
              <div className="text-xs text-gray-500">
                Leave password empty to use default: password123
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
                >
                  {loading ? 'Adding...' : 'Add Admin'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddAdmin(false)}
                  className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Message Toast */}
      {message && (
        <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {message}
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">System Overview</h3>
        <div className="space-y-2 text-gray-600">
          <p>✅ Doctors can be added here or from Doctors Management page</p>
          <p>✅ Patients register themselves via the /register page</p>
          <p>✅ Admins can be added by existing admins only</p>
          <p>✅ All users can login with their email and password</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard