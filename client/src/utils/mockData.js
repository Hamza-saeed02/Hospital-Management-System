// Mock Doctors Data
export const mockDoctors = [
  { 
    id: 1, 
    name: 'Dr. Sarah Johnson', 
    email: 'sarah@hsm.com', 
    specialization: 'Cardiology', 
    phone: '+1234567890' 
  },
  { 
    id: 2, 
    name: 'Dr. Michael Chen', 
    email: 'michael@hsm.com', 
    specialization: 'Neurology', 
    phone: '+1234567891' 
  },
  { 
    id: 3, 
    name: 'Dr. Emily Brown', 
    email: 'emily@hsm.com', 
    specialization: 'Pediatrics', 
    phone: '+1234567892' 
  },
  { 
    id: 4, 
    name: 'Dr. James Wilson', 
    email: 'james@hsm.com', 
    specialization: 'Orthopedics', 
    phone: '+1234567893' 
  },
  { 
    id: 5, 
    name: 'Dr. Lisa Martinez', 
    email: 'lisa@hsm.com', 
    specialization: 'Dermatology', 
    phone: '+1234567894' 
  }
]

// Mock Patients Data
export const mockPatients = [
  { 
    id: 1, 
    name: 'John Doe', 
    email: 'john@example.com', 
    phone: '+1234567890', 
    dob: '1990-01-15' 
  },
  { 
    id: 2, 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    phone: '+1234567891', 
    dob: '1985-05-20' 
  },
  { 
    id: 3, 
    name: 'Bob Wilson', 
    email: 'bob@example.com', 
    phone: '+1234567892', 
    dob: '1995-08-10' 
  },
  { 
    id: 4, 
    name: 'Alice Brown', 
    email: 'alice@example.com', 
    phone: '+1234567893', 
    dob: '1988-03-25' 
  },
  { 
    id: 5, 
    name: 'Charlie Davis', 
    email: 'charlie@example.com', 
    phone: '+1234567894', 
    dob: '1992-11-30' 
  }
]

// Mock Appointments Data
export const mockAppointments = [
  { 
    id: 1, 
    patientId: 1, 
    patientName: 'John Doe', 
    doctorId: 1, 
    doctorName: 'Dr. Sarah Johnson', 
    date: '2026-05-20T10:00:00', 
    status: 'CONFIRMED' 
  },
  { 
    id: 2, 
    patientId: 2, 
    patientName: 'Jane Smith', 
    doctorId: 2, 
    doctorName: 'Dr. Michael Chen', 
    date: '2026-05-21T14:30:00', 
    status: 'PENDING' 
  },
  { 
    id: 3, 
    patientId: 3, 
    patientName: 'Bob Wilson', 
    doctorId: 1, 
    doctorName: 'Dr. Sarah Johnson', 
    date: '2026-05-22T11:00:00', 
    status: 'CONFIRMED' 
  },
  { 
    id: 4, 
    patientId: 1, 
    patientName: 'John Doe', 
    doctorId: 3, 
    doctorName: 'Dr. Emily Brown', 
    date: '2026-05-25T09:30:00', 
    status: 'PENDING' 
  },
  { 
    id: 5, 
    patientId: 4, 
    patientName: 'Alice Brown', 
    doctorId: 2, 
    doctorName: 'Dr. Michael Chen', 
    date: '2026-05-23T15:00:00', 
    status: 'CANCELLED' 
  },
  { 
    id: 6, 
    patientId: 5, 
    patientName: 'Charlie Davis', 
    doctorId: 4, 
    doctorName: 'Dr. James Wilson', 
    date: '2026-05-24T13:00:00', 
    status: 'CONFIRMED' 
  },
  { 
    id: 7, 
    patientId: 2, 
    patientName: 'Jane Smith', 
    doctorId: 5, 
    doctorName: 'Dr. Lisa Martinez', 
    date: '2026-05-26T16:00:00', 
    status: 'PENDING' 
  }
]

// Mock Users for Authentication
export const mockUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@hsm.com',
    password: 'password123',
    role: 'ADMIN'
  },
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    email: 'doctor@hsm.com',
    password: 'password123',
    role: 'DOCTOR',
    specialization: 'Cardiology'
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'patient@hsm.com',
    password: 'password123',
    role: 'PATIENT'
  }
]

// Helper function to get doctor by ID
export const getDoctorById = (id) => {
  return mockDoctors.find(doctor => doctor.id === id)
}

// Helper function to get patient by ID
export const getPatientById = (id) => {
  return mockPatients.find(patient => patient.id === id)
}

// Helper function to get appointments by doctor ID
export const getAppointmentsByDoctor = (doctorId) => {
  return mockAppointments.filter(apt => apt.doctorId === doctorId)
}

// Helper function to get appointments by patient ID
export const getAppointmentsByPatient = (patientId) => {
  return mockAppointments.filter(apt => apt.patientId === patientId)
}

// Helper function to get appointments by status
export const getAppointmentsByStatus = (status) => {
  return mockAppointments.filter(apt => apt.status === status)
}