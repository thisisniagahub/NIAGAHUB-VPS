
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting Data Seeding for The Famous Market...')

    // 1. Create Core Users
    const userAdmin = await prisma.user.upsert({
        where: { email: 'admin@famousmarket.com' },
        update: {},
        create: {
            email: 'admin@famousmarket.com',
            name: 'Megat Admin',
            role: 'admin',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Megat',
        },
    })

    // 2. Create Realistic Customers (Malay Demographics)
    const customers = [
        { name: 'Siti Nurhaliza', email: 'siti@gmail.com' },
        { name: 'Ali Baba', email: 'ali@yahoo.com' },
        { name: 'Khairul Aming', email: 'ka@sambalnyet.com' },
        { name: 'Sofyank', email: 'sofyank@vfx.com' },
        { name: 'Alif Satar', email: 'alif@ironman.com' },
        { name: 'Jane Teoh', email: 'jane@beauty.com' },
        { name: 'Raju Kumara', email: 'raju@tech.com' },
        { name: 'Mei Ling', email: 'mei@fashion.com' },
    ]

    for (const cust of customers) {
        const user = await prisma.user.upsert({
            where: { email: cust.email },
            update: {},
            create: {
                email: cust.email,
                name: cust.name,
                image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cust.name.replace(' ', '')}`,
            },
        })

        // Create CLV for each customer
        await prisma.customerLifeValue.create({
            data: {
                userId: user.id,
                totalSpent: Math.floor(Math.random() * 5000) + 100,
                orderCount: Math.floor(Math.random() * 20) + 1,
                clvScore: Math.floor(Math.random() * 100),
                segment: ['vip', 'active', 'new'][Math.floor(Math.random() * 3)],
            }
        })
    }

    console.log('✅ Created Users & CLV Profiles')

    // 3. Create Store & Products
    const shopeeStore = await prisma.store.create({
        data: {
            userId: userAdmin.id,
            platform: 'SHOPEE',
            name: 'The Famous Shop',
            isConnected: true,
            shopId: 'shopee_001',
        }
    })

    const categories = ['Electronics', 'Beauty', 'Fashion', 'Home']
    const products = []

    for (let i = 1; i <= 50; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)]
        const price = parseFloat((Math.random() * 200 + 10).toFixed(2))

        products.push({
            storeId: shopeeStore.id,
            remoteId: `prod_${i}`,
            name: `${category} Premium Item ${i}`,
            price: price,
            stock: Math.floor(Math.random() * 100),
            status: 'LIVE',
            imageUrl: `https://source.unsplash.com/random/400x400/?${category.toLowerCase()}`
        })
    }

    await prisma.syncedProduct.createMany({ data: products })
    console.log('✅ Created 50+ Real Products')

    // 4. Create Historical Orders
    const allProducts = await prisma.syncedProduct.findMany()
    const allUsers = await prisma.user.findMany()

    const orders = []
    for (let i = 0; i < 200; i++) {
        const randomProduct = allProducts[Math.floor(Math.random() * allProducts.length)]
        const randomUser = allUsers[Math.floor(Math.random() * allUsers.length)]
        const date = new Date()
        date.setDate(date.getDate() - Math.floor(Math.random() * 180)) // Past 6 months

        orders.push({
            storeId: shopeeStore.id,
            remoteId: `order_${date.getTime()}_${i}`,
            status: ['COMPLETED', 'SHIPPED', 'PROCESSING'][Math.floor(Math.random() * 3)],
            totalAmount: randomProduct.price * (Math.floor(Math.random() * 3) + 1),
            createdAt: date,
            syncedAt: new Date(),
        })
    }

    await prisma.syncedOrder.createMany({ data: orders })
    console.log('✅ Created 200+ Historical Orders')

    // 5. Social & Marketing Data
    const kaSubject = await prisma.researchSubject.upsert({
        where: { name: 'khairul_aming' },
        update: {},
        create: {
            name: 'khairul_aming',
            displayName: 'Khairul Aming',
            description: 'Sambal Nyet Empire',
            tiktok: 'https://tiktok.com/@khairulaming',
        }
    })

    // Create Campaign
    const campaign = await prisma.marketingCampaign.create({
        data: {
            name: 'Ramadan Sale 2026',
            type: 'social',
            status: 'active',
            budget: 5000,
            revenue: 15000,
            startDate: new Date(),
        }
    })

    await prisma.socialEngagement.create({
        data: {
            campaignId: campaign.id,
            platform: 'tiktok',
            postId: 'video_ramadan_01',
            likes: 154000,
            shares: 12000,
            comments: 3400,
        }
    })

    console.log('✅ Seeded Social & Marketing Data')
    console.log('🌱 Application Data Seeding Complete!')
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
