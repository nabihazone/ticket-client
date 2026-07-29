import { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

export const getAuthCookieOptions = (
    options: Partial<ResponseCookie> = {}
): Partial<ResponseCookie> => {
    const secure = process.env.NODE_ENV === "production";
    const sameSite = secure ? options.sameSite || "none" : "lax";

    return {
        ...options,
        secure,
        httpOnly: true,
        sameSite,
        path: options.path || "/",
    };
};
