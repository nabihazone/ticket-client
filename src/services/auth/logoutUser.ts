"use server";

import { deleteCookie } from "./tokenHandlers.server";

export async function logoutUser() {
    await deleteCookie("accessToken");
    await deleteCookie("refreshToken");

    return {
        success: true,
        message: "Logged out successfully",
    };
}
