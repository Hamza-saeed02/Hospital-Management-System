import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
  const { user } = useAuth()

  const menuItems = {
    ADMIN: [
      { path: '/admin', name: 'Dashboard', icon: '📊' },
      { path: '/admin/doctors', name: 'Doctors', icon: '👨‍⚕️' },
      { path: '/admin/patients', name: 'Patients', icon: '🧑' },
      { path: '/admin/appointments', name: 'Appointments', icon: '📅' },
    ],
    DOCTOR: [
      { path: '/doctor', name: 'Dashboard', icon: '📊' },
      { path: '/doctor/appointments', name: 'My Appointments', icon: '📅' },
    ],
    PATIENT: [
      { path: '/patient', name: 'Dashboard', icon: '📊' },
      { path: '/patient/book', name: 'Book Appointment', icon: '✏️' },
      { path: '/patient/appointments', name: 'My Appointments', icon: '📅' },
    ]
  }

  const items = menuItems[user?.role] || []

  return (
    <aside className="w-64 bg-white shadow-md">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-600">HSM System</h1>
        <p className="text-sm text-gray-500 mt-1">{user?.role}</p>
      </div>
      <nav className="mt-6">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
                isActive ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' : ''
              }`
            }
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar