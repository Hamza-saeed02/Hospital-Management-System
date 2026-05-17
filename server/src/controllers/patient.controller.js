import { prisma } from "../prisma/client.js";
import bcrypt from "bcryptjs";

// Create patient (admin or self-register)
export const createPatient = async (req, res) => {
  try {
    const { name, email, password, phone, dob } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "PATIENT"
      }
    });

    const patient = await prisma.patient.create({
      data: {
        userId: user.id,
        phone: phone || null,
        dob: dob || null
      },
      include: {
        user: true
      }
    });

    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all patients (admin only)
export const getPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      include: {
        user: true,
        appointments: {
          include: {
            doctor: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get patient by ID
export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
      include: {
        user: true,
        appointments: {
          include: {
            doctor: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete patient (admin only)
export const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.patient.delete({
      where: { id: parseInt(id) }
    });
    
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};