import { PrismaClient } from '@prisma/client'
import * as dotenv from 'dotenv'

import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

dotenv.config()

const connectionString = `${process.env.DATABASE_URL}`
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
    const email = 'jules@example.com'

    // Upsert user: create if not exists, update nothing if exists
    const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: {
            email,
            name: 'Jules',
            password: 'hashed_password_placeholder', // In a real app, hash this!
            currency: 'EUR'
        },
    })

    console.log({ user })

    // Create a default bank account if it doesn't exist
    const account = await prisma.bankAccount.createMany({
        data: [
            {
                name: 'Main Account',
                type: 'Checking',
                balance: 1000,
                userId: user.id,
                color: '#3b82f6' // Blue-500
            }
        ],
        skipDuplicates: true
    })

    console.log({ account })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
