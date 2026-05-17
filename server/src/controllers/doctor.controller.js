import { prisma } from "../prisma/client.js";

// Create doctor (admin only)
export const createDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, phone } = req.body;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Hash password
    const bcrypt = await import("bcryptjs");
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with doctor role
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "DOCTOR"
      }
    });

    // Create doctor profile
    const doctor = await prisma.doctor.create({
      data: {
        userId: user.id,
        specialization: specialization || null
      },
      include: {
        user: true
      }
    });

    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany({
      include: {
        user: true,
        appointments: {
          include: {
            patient: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get doctor by ID
export const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await prisma.doctor.findUnique({
      where: { id: parseInt(id) },
      include: {
        user: true,
        appointments: {
          include: {
            patient: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete doctor (admin only)
export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    
    // First delete doctor profile
    await prisma.doctor.delete({
      where: { id: parseInt(id) }
    });
    
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};