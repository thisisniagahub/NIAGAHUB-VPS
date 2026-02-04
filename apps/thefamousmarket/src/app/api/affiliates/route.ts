import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateShortCode } from "@/lib/utils";

// GET - Fetch all affiliate links
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const platform = searchParams.get("platform");
        const status = searchParams.get("status") || "active";

        const affiliates = await prisma.affiliateLink.findMany({
            where: {
                ...(platform && { platform }),
                status,
            },
            orderBy: { createdAt: "desc" },
            include: {
                _count: {
                    select: { clickLogs: true },
                },
            },
        });

        return NextResponse.json({
            success: true,
            data: affiliates,
            total: affiliates.length,
        });
    } catch (error) {
        console.error("Affiliate API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch affiliates" },
            { status: 500 }
        );
    }
}

// POST - Create new affiliate link
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, platform, productUrl, affiliateUrl, commission, category, userId } = body;

        // Generate unique short code
        const shortCode = generateShortCode(8);

        const newAffiliate = await prisma.affiliateLink.create({
            data: {
                name,
                platform,
                productUrl,
                affiliateUrl,
                shortCode,
                commission: commission || 0,
                category,
                userId: userId || "default-user", // Replace with actual auth user
                status: "active",
            },
        });

        return NextResponse.json({
            success: true,
            message: "Affiliate link created",
            data: newAffiliate,
            trackingUrl: `/go/${shortCode}`,
        });
    } catch (error) {
        console.error("Affiliate API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to create affiliate link" },
            { status: 500 }
        );
    }
}

// PUT - Update affiliate link
export async function PUT(request: NextRequest) {
    try {
        const body = await request.json();
        const { id, name, platform, productUrl, affiliateUrl, commission, category, status } = body;

        const updated = await prisma.affiliateLink.update({
            where: { id },
            data: {
                ...(name && { name }),
                ...(platform && { platform }),
                ...(productUrl && { productUrl }),
                ...(affiliateUrl && { affiliateUrl }),
                ...(commission !== undefined && { commission }),
                ...(category && { category }),
                ...(status && { status }),
            },
        });

        return NextResponse.json({
            success: true,
            message: "Affiliate link updated",
            data: updated,
        });
    } catch (error) {
        console.error("Affiliate API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to update affiliate link" },
            { status: 500 }
        );
    }
}

// DELETE - Remove affiliate link
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json(
                { success: false, error: "ID required" },
                { status: 400 }
            );
        }

        await prisma.affiliateLink.delete({
            where: { id },
        });

        return NextResponse.json({
            success: true,
            message: "Affiliate link deleted",
        });
    } catch (error) {
        console.error("Affiliate API Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to delete affiliate link" },
            { status: 500 }
        );
    }
}
