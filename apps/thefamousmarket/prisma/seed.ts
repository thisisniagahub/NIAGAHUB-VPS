import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Seeding TheFamousMarket database...')

    // Create test user first
    const user = await prisma.user.upsert({
        where: { email: 'admin@thefamousmarket.com' },
        update: {},
        create: {
            email: 'admin@thefamousmarket.com',
            name: 'Admin',
            role: 'admin',
        },
    })

    console.log('✅ Created user:', user.email)

    // Create research subject (Khairul Aming)
    const khairulAming = await prisma.researchSubject.upsert({
        where: { name: 'khairul_aming' },
        update: {},
        create: {
            name: 'khairul_aming',
            displayName: 'Khairul Aming',
            description: 'Malaysian F&B Content Creator | Sambal Nyet Founder | 10M+ Followers',
            instagram: '@khaborneo',
            tiktok: '@khaborneo',
            youtube: 'Khairul Aming',
            shopee: 'sambal_nyet_official',
            website: 'https://sambalnyetkha.com',
        },
    })

    console.log('✅ Created research subject:', khairulAming.displayName)

    // Create milestones
    const milestones = [
        { title: 'First TikTok', description: 'Started cooking content from home kitchen', date: new Date('2019-06-01'), followers: 1000 },
        { title: 'Viral Hit', description: 'Ayam masak lemak video hit 5M views', date: new Date('2020-03-15'), followers: 500000 },
        { title: 'Sambal Nyet Launch', description: 'First batch sold out in 2 minutes', date: new Date('2021-01-10'), followers: 1500000, revenue: 250000 },
        { title: '1M Followers', description: 'Reached first million on TikTok', date: new Date('2022-05-20'), followers: 3000000 },
        { title: 'Built Factory', description: 'Expanded to full production facility', date: new Date('2023-02-01'), followers: 6000000, revenue: 5000000 },
        { title: '5M+ Followers', description: 'Became top F&B creator in Malaysia', date: new Date('2024-06-15'), followers: 8000000, revenue: 15000000 },
        { title: '10M+ Followers', description: 'Household name, multiple product lines', date: new Date('2025-01-01'), followers: 10200000, revenue: 50000000 },
    ]

    for (const milestone of milestones) {
        await prisma.researchMilestone.create({
            data: {
                subjectId: khairulAming.id,
                title: milestone.title,
                description: milestone.description,
                date: milestone.date,
                followers: milestone.followers,
                revenue: milestone.revenue,
            },
        })
    }

    console.log('✅ Created', milestones.length, 'milestones')

    // Create insights
    const insights = [
        { category: 'content_strategy', title: 'Authenticity First', insight: 'Shows real cooking process, mistakes and all. Never pretends to be perfect.', priority: 10 },
        { category: 'content_strategy', title: 'Consistent Posting', insight: 'Posts 2-3 TikToks daily during growth phase. Never misses a day.', priority: 9 },
        { category: 'content_strategy', title: 'Storytelling', insight: 'Every recipe has a story - childhood, family, culture. Creates emotional connection.', priority: 9 },
        { category: 'growth_hack', title: 'Trend Riding', insight: 'Jumps on trending sounds while staying authentic to food niche.', priority: 9 },
        { category: 'growth_hack', title: 'Community Building', insight: 'Replies to comments, creates inside jokes with followers.', priority: 9 },
        { category: 'monetization', title: 'Product-Led', insight: 'Created own product (Sambal Nyet) vs just sponsorships. Owns the value chain.', priority: 10 },
        { category: 'monetization', title: 'Scarcity Marketing', insight: 'Limited drops create urgency and virality. Always sells out.', priority: 9 },
        { category: 'branding', title: 'Personal Brand', insight: 'Built strong personal brand before product. Fans buy because of HIM.', priority: 8 },
    ]

    for (const insight of insights) {
        await prisma.researchInsight.create({
            data: {
                subjectId: khairulAming.id,
                category: insight.category,
                title: insight.title,
                insight: insight.insight,
                priority: insight.priority,
                actionable: true,
            },
        })
    }

    console.log('✅ Created', insights.length, 'insights')

    // Create research posts
    const posts = [
        { platform: 'tiktok', postId: 'tiktok_001', title: 'Sambal Nyet Restock Announcement', views: 4200000, likes: 764000, comments: 45200, shares: 89000 },
        { platform: 'instagram', postId: 'ig_001', title: 'Behind the Factory', views: 890000, likes: 111250, comments: 12000, shares: 23400 },
        { platform: 'youtube', postId: 'yt_001', title: 'Cooking with Family', views: 1100000, likes: 97900, comments: 8900, shares: 15600 },
        { platform: 'tiktok', postId: 'tiktok_002', title: 'Ayam Masak Lemak Viral', views: 5600000, likes: 890000, comments: 67000, shares: 120000 },
        { platform: 'tiktok', postId: 'tiktok_003', title: 'Nasi Lemak Hack', views: 3200000, likes: 456000, comments: 34000, shares: 78000 },
    ]

    for (const post of posts) {
        await prisma.researchPost.create({
            data: {
                subjectId: khairulAming.id,
                platform: post.platform,
                postId: post.postId,
                postUrl: `https://example.com/${post.platform}/${post.postId}`,
                caption: post.title,
                views: post.views,
                likes: post.likes,
                comments: post.comments,
                shares: post.shares,
                postedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
            },
        })
    }

    console.log('✅ Created', posts.length, 'research posts')

    // Create affiliate links
    const affiliateLinks = [
        { name: 'Sambal Nyet (Khairul Aming)', platform: 'shopee', productUrl: 'https://shopee.com.my/sambal-nyet', shortCode: 'sambal-nyet' },
        { name: 'Air Fryer Philips HD9252', platform: 'shopee', productUrl: 'https://shopee.com.my/airfryer', shortCode: 'airfryer-philips' },
        { name: 'Nescafe Malaysia Pack', platform: 'tiktok_shop', productUrl: 'https://tiktok.com/shop/nescafe', shortCode: 'nescafe-pack' },
        { name: 'Milo Kotak Bundle', platform: 'shopee', productUrl: 'https://shopee.com.my/milo', shortCode: 'milo-bundle' },
        { name: 'Rice Cooker Tefal', platform: 'lazada', productUrl: 'https://lazada.com.my/tefal', shortCode: 'tefal-rc' },
        { name: 'Beras Jasmine ST25', platform: 'tiktok_shop', productUrl: 'https://tiktok.com/shop/beras', shortCode: 'beras-st25' },
    ]

    for (const link of affiliateLinks) {
        await prisma.affiliateLink.create({
            data: {
                name: link.name,
                platform: link.platform,
                productUrl: link.productUrl,
                affiliateUrl: `${link.productUrl}?aff=thefamousmarket`,
                shortCode: link.shortCode,
                commission: Math.random() * 15 + 5,
                category: 'F&B',
                userId: user.id,
                clicks: Math.floor(Math.random() * 15000),
                conversions: Math.floor(Math.random() * 1000),
                revenue: Math.floor(Math.random() * 3000),
            },
        })
    }

    console.log('✅ Created', affiliateLinks.length, 'affiliate links')

    // Create content items
    const contentItems = [
        { title: 'Sambal Nyet Hack - Rahsia Rasa Pedas!', type: 'tiktok', status: 'published', views: 125000, likes: 15200, comments: 892, shares: 2100 },
        { title: 'Best Nasi Lemak KL 2026 - Hidden Gems!', type: 'instagram', status: 'published', views: 89000, likes: 8700, comments: 456, shares: 1200 },
        { title: 'Ramadan Food Guide 2026', type: 'tiktok', status: 'scheduled', views: 0, likes: 0, comments: 0, shares: 0 },
        { title: 'Hidden Gem Penang - Mee Goreng Mamak', type: 'youtube', status: 'draft', views: 0, likes: 0, comments: 0, shares: 0 },
        { title: 'Air Fryer Ayam Goreng - Crispy Gila!', type: 'tiktok', status: 'published', views: 234500, likes: 28900, comments: 1200, shares: 4500 },
        { title: 'Resepi Rendang Tok - Warisan Keluarga', type: 'instagram', status: 'published', views: 156700, likes: 19200, comments: 2300, shares: 3800 },
    ]

    for (const content of contentItems) {
        await prisma.content.create({
            data: {
                title: content.title,
                type: content.type,
                status: content.status,
                views: content.views,
                likes: content.likes,
                comments: content.comments,
                shares: content.shares,
                userId: user.id,
                publishedAt: content.status === 'published' ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) : null,
                scheduledAt: content.status === 'scheduled' ? new Date(Date.now() + 24 * 60 * 60 * 1000) : null,
            },
        })
    }

    console.log('✅ Created', contentItems.length, 'content items')

    // Create daily metrics (last 30 days)
    for (let i = 0; i < 30; i++) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        date.setHours(0, 0, 0, 0)

        await prisma.dailyMetric.upsert({
            where: { date: date },
            update: {},
            create: {
                date: date,
                tiktokFollowers: 50000 + Math.floor(Math.random() * 10000),
                instagramFollowers: 25000 + Math.floor(Math.random() * 5000),
                totalViews: Math.floor(50000 + Math.random() * 100000),
                totalLikes: Math.floor(5000 + Math.random() * 10000),
                totalClicks: Math.floor(1000 + Math.random() * 5000),
                affiliateRevenue: Math.floor(100 + Math.random() * 500),
                brandDealRevenue: Math.floor(0 + Math.random() * 200),
                totalRevenue: Math.floor(100 + Math.random() * 700),
            },
        })
    }

    console.log('✅ Created 30 days of metrics')

    // Create goals
    const goals = [
        { name: 'TikTok 100K Followers', type: 'followers', target: 100000, current: 54000 },
        { name: 'RM10K Monthly Affiliate Revenue', type: 'revenue', target: 10000, current: 3500 },
        { name: '30 Videos This Month', type: 'content', target: 30, current: 18 },
    ]

    for (const goal of goals) {
        await prisma.goal.create({
            data: {
                name: goal.name,
                type: goal.type,
                target: goal.target,
                current: goal.current,
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        })
    }

    console.log('✅ Created', goals.length, 'goals')

    console.log('\n🎉 Database seeding complete!')
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
