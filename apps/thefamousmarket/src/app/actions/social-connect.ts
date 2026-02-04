"use server";

import { socialClient } from "@/lib/social/client";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function connectSocialAccount(platform: string, codeOrUrl: string, type: "OAUTH" | "SOURCE" = "OAUTH") {
    try {
        let accountData;

        if (type === "SOURCE") {
            // "NotebookLLM" style connection: Learn from URL
            accountData = await socialClient.connectPublicSource(codeOrUrl, platform as any);
        } else {
            // Standard OAuth Exchange
            // const tokenData = await socialClient.exchangeCodeForToken(platform, codeOrUrl);
            // accountData = await socialClient.getProfile(platform, tokenData.access_token);
            // ... (We would map this to match our schema)
            throw new Error("OAuth type not fully implemented in this action yet.");
        }

        // Save to DB
        await prisma.socialAccount.upsert({
            where: {
                platform_platformId: {
                    platform: platform.toUpperCase(),
                    platformId: accountData.platformId
                }
            },
            create: {
                platform: platform.toUpperCase(),
                platformId: accountData.platformId,
                username: accountData.username,
                avatarUrl: accountData.avatarUrl,
                isConnected: true,
                accessToken: type === "SOURCE" ? "SIMULATED_TOKEN" : "REAL_TOKEN", // Simplify for now
                refreshToken: "SIMULATED_REFRESH",
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365) // 1 year
            },
            update: {
                username: accountData.username,
                avatarUrl: accountData.avatarUrl,
                isConnected: true,
                updatedAt: new Date()
            }
        });

        revalidatePath("/settings/stores");
        return { success: true };

    } catch (error) {
        console.error("Failed to connect social account:", error);
        throw new Error("Failed to connect social account");
    }
}

export async function getSocialAuthUrl(platform: string) {
    try {
        const url = await socialClient.getAuthUrl(platform);
        return { url };
    } catch (error) {
        console.error("Failed to get auth url:", error);
        return { error: "Failed to get auth url" };
    }
}
