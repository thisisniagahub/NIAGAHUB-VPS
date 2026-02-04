"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveSystemConfig(key: string, value: string, isSecret = false) {
    try {
        await prisma.systemConfig.upsert({
            where: { key },
            create: { key, value, isSecret },
            update: { value, isSecret }
        });
        revalidatePath("/settings");
        return { success: true };
    } catch (error) {
        console.error("Failed to save config:", error);
        return { success: false, error: "Failed to save configuration" };
    }
}

export async function getSystemConfig(key: string) {
    try {
        const config = await prisma.systemConfig.findUnique({
            where: { key }
        });
        return config?.value || "";
    } catch (error) {
        return "";
    }
}

export async function getAllSystemConfigs() {
    try {
        return await prisma.systemConfig.findMany();
    } catch (error) {
        return [];
    }
}
