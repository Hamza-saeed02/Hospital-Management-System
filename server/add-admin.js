import { prisma } from './src/prisma/client.js'
import bcrypt from 'bcryptjs'

async function addAdmin() {
  try {
    console.log('🔧 Adding admin user...')

    // Admin details
    const adminData = {
      name: 'Asif Dhillon',
      email: 'admin@hsm.com',
      password: 'password123',
      role: 'ADMIN'
    }

    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminData.email }
    })

    if (existingAdmin) {
      console.log('⚠️ Admin already exists!')
      console.log('Email:', existingAdmin.email)
      console.log('Role:', existingAdmin.role)
      return
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 10)

    // Create admin user
    const admin = await prisma.user.create({
      data: {
        name: adminData.name,
        email: adminData.email,
        password: hashedPassword,
        role: adminData.role
      }
    })

    console.log('✅ Admin created successfully!')
    console.log('📧 Email:', admin.email)
    console.log('🔑 Password:', adminData.password)
    console.log('👤 Role:', admin.role)

  } catch (error) {
    console.error('❌ Error creating admin:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

addAdmin()