
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

// Security guard: only run if explicitly enabled
if (process.env.ALLOW_SEED !== 'true') {
  console.log('Seed disabled. Set ALLOW_SEED=true to enable seeding.')
  process.exit(0)
}

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  
  const admin = await prisma.user.upsert({
    where: { email: 'ssladmin@digitalzoo.com' },
    update: {},
    create: {
      email: 'ssladmin@digitalzoo.com',
      password: adminPassword,
      name: 'SocialSuite Admin',
      role: 'ADMIN'
    }
  })

  console.log('✅ Admin user created:', admin.email)

  // Create sample client
  const client = await prisma.client.upsert({
    where: { email: 'demo@client.com' },
    update: {},
    create: {
      name: 'Demo Client',
      email: 'demo@client.com',
      isActive: true
    }
  })

  console.log('✅ Sample client created:', client.name)

  // Create client user
  const clientPassword = await bcrypt.hash('client123', 12)
  
  const clientUser = await prisma.user.upsert({
    where: { email: 'demo@client.com' },
    update: {},
    create: {
      email: 'demo@client.com',
      password: clientPassword,
      name: 'Demo Client User',
      role: 'CLIENT',
      clientId: client.id
    }
  })

  console.log('✅ Client user created:', clientUser.email)

  // Add sample audit log
  await prisma.auditLog.create({
    data: {
      action: 'SEED_DATABASE',
      resource: 'DATABASE',
      userId: admin.id,
      details: 'Database seeded with initial data'
    }
  })

  console.log('✅ Sample audit log created')
  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
