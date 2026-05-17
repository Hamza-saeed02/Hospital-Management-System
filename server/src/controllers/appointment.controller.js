import { prisma } from "../prisma/client.js";

// Create appointment (patient only)
export const createAppointment = async (req, res) => {
  try {
    const { doctorId, date } = req.body;
    const patientId = req.user.id;

    // Get patient profile
    const patient = await prisma.patient.findUnique({
      where: { userId: patientId }
    });

    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const appointment = await prisma.appointment.create({
      data: {
        doctorId: parseInt(doctorId),
        patientId: patient.id,
        date: new Date(date),
        status: "PENDING"
      },
      include: {
        doctor: {
          include: {
            user: true
          }
        },
        patient: {
          include: {
            user: true
          }
        }
      }
    });

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get my appointments (patient)
export const getMyAppointments = async (req, res) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: { userId: req.user.id }
    });

    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const appointments = await prisma.appointment.findMany({
      where: { patientId: patient.id },
      include: {
        doctor: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        date: 'desc'
      }
    });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get doctor appointments (doctor only)
export const getDoctorAppointments = async (req, res) => {
  try {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: req.user.id }
    });

    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    const appointments = await prisma.appointment.findMany({
      where: { doctorId: doctor.id },
      include: {
        patient: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        date: 'asc'
      }
    });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all appointments (admin only)
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        doctor: {
          include: {
            user: true
          }
        },
        patient: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        date: 'desc'
      }
    });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update appointment status (doctor/admin)
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const appointment = await prisma.appointment.update({
      where: { id: parseInt(id) },
      data: { status },
      include: {
        doctor: {
          include: {
            user: true
          }
        },
        patient: {
          include: {
            user: true
          }
        }
      }
    });

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete appointment (admin only)
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.appointment.delete({
      where: { id: parseInt(id) }
    });
    
    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};