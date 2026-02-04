import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /go/[code] - Track click and redirect
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ code: string }> }
) {
    try {
        const { code } = await params;

        // Find affiliate link by short code
        const affiliate = await prisma.affiliateLink.findUnique({
            where: { shortCode: code },
        });

        if (!affiliate) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        // Log the click
        const userAgent = request.headers.get("user-agent") || "";
        const referer = request.headers.get("referer") || "";
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "";

        // Hash IP for privacy
        const ipHash = ip ? Buffer.from(ip).toString("base64").slice(0, 16) : null;

        // Create click log and increment counter
        await Promise.all([
            prisma.clickLog.create({
                data: {
                    affiliateId: affiliate.id,
                    userAgent,
                    referrer: referer,
                    ipHash,
                },
            }),
            prisma.affiliateLink.update({
                where: { id: affiliate.id },
                data: { clicks: { increment: 1 } },
            }),
        ]);

        // Redirect to affiliate URL
        return NextResponse.redirect(affiliate.affiliateUrl);
    } catch (error) {
        console.error("Redirect Error:", error);
        return NextResponse.redirect(new URL("/", request.url));
    }
}
