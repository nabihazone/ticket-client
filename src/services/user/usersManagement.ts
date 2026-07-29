"use server";

import { serverFetch } from "@/lib/server-fetch";

export async function getUsers(queryString?: string) {
    try {
        const response = await serverFetch.get(
            `/api/v1/user${queryString ? `?${queryString}` : ""}`
        );
        const result = await response.json();

        return result;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Something went wrong";

        return {
            success: false,
            message: process.env.NODE_ENV === "development" ? message : "Something went wrong",
            data: [],
        };
    }
}
