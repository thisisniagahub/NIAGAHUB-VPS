import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET - Fetch analytics data
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const period = searchParams.get("period") || "7d";

        // Calculate date range
        const now = new Date();
        let startDate = new Date();

        switch (period) {
            case "24h":
                startDate.setHours(now.getHours() - 24);
                break;
            case "7d":
                startDate.setDate(now.getDate() - 7);
                break;
            case "30d":
                startDate.setDate(now.getDate() - 30);
                break;
            case "90d":
                startDate.setDate(now.getDate() - 90);
                break;
            default:
                startDate.setDate(now.getDate() - 7);
        }

        // Fetch aggregate data
        const [
            totalContent,
            totalAffiliates,
            clickLogs,
            dailyMetrics,
            topContent,
            topAffiliates,
        ] = await Promise.all([
            prisma.content.count(),
            prisma.affiliateLink.count({ where: { status: "active" } }),
            prisma.clickLog.count({
                where: { timestamp: { gte: startDate } },
            }),
            prisma.dailyMetric.findMany({
                where: { date: { gte: startDate } },
                orderBy: { date: "asc" },
            }),
            prisma.content.findMany({
                orderBy: { views: "desc" },
                take: 5,
            }),
            prisma.affiliateLink.findMany({
                orderBy: { revenue: "desc" },
                take: 5,
            }),
        ]);

        // Calculate totals
        const totalViews = dailyMetrics.reduce((sum, m) => sum + m.totalViews, 0);
        const totalRevenue = dailyMetrics.reduce((sum, m) => sum + m.totalRevenue, 0);
        const affiliateRevenue = dailyMetrics.reduce((sum, m) => sum + m.affiliateRevenue, 0);

        return NextResponse.json({
            success: true,
            period,
            data: {
                overview: {
                    totalContent,
                    totalAffiliates,
                    totalClicks: clickLogs,
                    totalViews,
                    totalRevenue,
                    affiliateRevenue,
                },
                dailyMetrics,
                topContent,
                topAffiliates,
            },
        });
    } catch (error) {
        console.error("Analytics API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch analytics" },
            { status: 500 }
        );
    }
}

// POST - Record new metrics
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { date, ...metrics } = body;

        const metricDate = date ? new Date(date) : new Date();
        metricDate.setHours(0, 0, 0, 0);

        const dailyMetric = await prisma.dailyMetric.upsert({
            where: { date: metricDate },
            update: metrics,
            create: {
                date: metricDate,
                ...metrics,
            },
        });

        return NextResponse.json({
            success: true,
            message: "Metrics recorded",
            data: dailyMetric,
        });
    } catch (error) {
        console.error("Analytics API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to record metrics" },
            { status: 500 }
        );
    }
}
