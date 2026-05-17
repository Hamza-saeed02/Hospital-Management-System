import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user } = useAuth()

  if (user) {
    const redirectPath = `/${user.role.toLowerCase()}`
    window.location.href = redirectPath
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">HSM System</h1>
          <p className="text-xl text-gray-600 mb-8">Hospital Service Manager</p>
          
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
            >
              Register as Patient
            </Link>
          </div>
          
          <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-3">👨‍⚕️</div>
              <h3 className="font-semibold mb-2">For Doctors</h3>
              <p className="text-gray-600 text-sm">View appointments and patient details</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-3">🧑</div>
              <h3 className="font-semibold mb-2">For Patients</h3>
              <p className="text-gray-600 text-sm">Book appointments online easily</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-semibold mb-2">For Admins</h3>
              <p className="text-gray-600 text-sm">Complete system management</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home