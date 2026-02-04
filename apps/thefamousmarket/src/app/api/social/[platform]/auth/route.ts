
import { NextRequest, NextResponse } from "next/server";
import { socialClient } from "@/lib/social/client";

export async function GET(
    request: NextRequest,
    { params }: { params: { platform: string } }
) {
    try {
        const url = await socialClient.getAuthUrl(params.platform);
        return NextResponse.redirect(url);
    } catch (error) {
        console.error("Auth Redirect Error:", error);
        return NextResponse.redirect(new URL("/settings/stores?error=unsupported_platform", request.url));
    }
}
