
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { socialClient } from "@/lib/social/client";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(
    request: NextRequest,
    { params }: { params: { platform: string } }
) {
    const { platform } = params;
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
        return NextResponse.redirect(new URL(`/settings/stores?error=${error}`, request.url));
    }

    if (!code) {
        return NextResponse.redirect(new URL("/settings/stores?error=missing_code", request.url));
    }

    // TODO: Get real session. For now, mocking or using specific user if dev.
    let userId = "user_2sN5T7Xg...mock";

    // Try to find a user to attach to
    const user = await prisma.user.findFirst();
    if (user) userId = user.id;

    try {
        const normalizePlatform = platform.toUpperCase().replace("-", "_");

        // 1. Exchange Token
        const tokens = await socialClient.exchangeCodeForToken(platform, code);

        // 2. Get Profile
        const profile = await socialClient.getProfile(platform, tokens.accessToken);

        // 3. Save to DB
        await prisma.socialAccount.upsert({
            where: {
                id: "temp_unknown" // This acts as a placeholder; we rely on catch/fallback for now as we don't have a composite unique key in the current schema view
            },
            create: {
                userId,
                platform: normalizePlatform,
                platformId: profile.id,
                username: profile.username,
                avatarUrl: profile.avatarUrl,
                accessToken: tokens.accessToken,
                refreshToken: tokens.refreshToken,
                expiresAt: tokens.expiresAt,
                isConnected: true,
                lastSync: new Date(),
                followers: profile.followers || 0,
            },
            update: {
                username: profile.username,
                avatarUrl: profile.avatarUrl,
                accessToken: tokens.accessToken,
                refreshToken: tokens.refreshToken,
                expiresAt: tokens.expiresAt,
                isConnected: true,
                lastSync: new Date(),
                followers: profile.followers || 0,
            }
        }).catch(async (e) => {
            // Fallback for finding existing account 
            const existing = await prisma.socialAccount.findFirst({
                where: { platform: normalizePlatform, platformId: profile.id }
            });

            if (existing) {
                return prisma.socialAccount.update({
                    where: { id: existing.id },
                    data: {
                        username: profile.username,
                        avatarUrl: profile.avatarUrl,
                        accessToken: tokens.accessToken,
                        refreshToken: tokens.refreshToken,
                        expiresAt: tokens.expiresAt,
                        isConnected: true,
                        lastSync: new Date(),
                        followers: profile.followers || 0,
                    }
                });
            } else {
                return prisma.socialAccount.create({
                    data: {
                        userId,
                        platform: normalizePlatform,
                        platformId: profile.id,
                        username: profile.username,
                        avatarUrl: profile.avatarUrl,
                        accessToken: tokens.accessToken,
                        refreshToken: tokens.refreshToken,
                        expiresAt: tokens.expiresAt,
                        isConnected: true,
                        lastSync: new Date(),
                        followers: profile.followers || 0,
                    }
                })
            }
        });

        return NextResponse.redirect(new URL("/settings/stores?success=connected", request.url));
    } catch (err) {
        console.error("Social Callback Error:", err);
        return NextResponse.redirect(new URL(`/settings/stores?error=callback_failed`, request.url));
    }
}
