import jwt, { JwtPayload } from 'jsonwebtoken';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';



import { getDefaultDashboardRoute, getRouteOwner, isAuthRoute, UserRole } from './lib/auth-utils';

import { verifyResetPasswordToken } from './lib/jwtHanlders';



// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const hasTokenRefreshedParam = request.nextUrl.searchParams.has('tokenRefreshed');

    // If coming back after token refresh, remove the param and continue
    if (hasTokenRefreshedParam) {
        const url = request.nextUrl.clone();
        url.searchParams.delete('tokenRefreshed');
        return NextResponse.redirect(url);
    }

    // Proxy has its own request/response cookie API. Do not import App Router
    // `next/headers` helpers here: they cannot run in this execution context.
    const accessToken = request.cookies.get("accessToken")?.value || null;
    const refreshToken = request.cookies.get("refreshToken")?.value || null;

    // Refreshing must also stay inside Proxy's request/response boundary. The
    // App Router cookie store cannot be used here.
    let needsRefresh = !accessToken;
    if (accessToken) {
        try {
            jwt.verify(accessToken, process.env.JWT_SECRET as string);
        } catch {
            needsRefresh = true;
        }
    }

    if (needsRefresh && refreshToken) {
        try {
            const refreshResponse = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/refresh-token`,
                { method: "POST", headers: { Cookie: `refreshToken=${refreshToken}` } }
            );
            const refreshedCookies = refreshResponse.headers.getSetCookie();

            if (
                refreshResponse.ok &&
                refreshedCookies.some((cookie) => cookie.startsWith("accessToken="))
            ) {
                const url = request.nextUrl.clone();
                url.searchParams.set("tokenRefreshed", "true");
                const response = NextResponse.redirect(url);
                refreshedCookies.forEach((cookie) => response.headers.append("Set-Cookie", cookie));
                return response;
            }
        } catch {
            // Fall through to the normal unauthenticated redirect below.
        }
    }

    let userRole: UserRole | null = null;
    if (accessToken) {
        let verifiedToken: JwtPayload | string;
        try {
            verifiedToken = jwt.verify(accessToken, process.env.JWT_SECRET as string);
        } catch {
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete("accessToken");
            response.cookies.delete("refreshToken");
            return response;
        }

        if (typeof verifiedToken === "string") {
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete("accessToken");
            response.cookies.delete("refreshToken");
            return response;
        }

        userRole = verifiedToken.role;
    }

    const routerOwner = getRouteOwner(pathname);


    const isAuth = isAuthRoute(pathname)

    // Rule 1 : User is logged in and trying to access auth route. Redirect to default dashboard
    if (accessToken && isAuth) {
        return NextResponse.redirect(new URL(getDefaultDashboardRoute(userRole as UserRole), request.url))
    }

    // Rule 2: Handle /reset-password route BEFORE checking authentication
    // This route has two valid cases:
    // 1. User coming from email reset link (has email + token in query params)
    // 2. Authenticated user with needPasswordChange=true
    if (pathname === "/reset-password") {
        const email = request.nextUrl.searchParams.get("email");
        const token = request.nextUrl.searchParams.get("token");

        // Case 1: User has needPasswordChange (newly created admin/doctor)
        if (accessToken) {
            return NextResponse.next();
        }

        // Case 2: Coming from email reset link (has email and token)
        if (email && token) {
            try {
                // Verify the token
                const verifiedToken = await verifyResetPasswordToken(token);

                if (!verifiedToken.success) {
                    return NextResponse.redirect(new URL('/forgot-password?error=expired-link', request.url));
                }

                // Verify email matches token
                if (verifiedToken.success && verifiedToken.payload!.email !== email) {
                    return NextResponse.redirect(new URL('/forgot-password?error=invalid-link', request.url));
                }

                // Token and email are valid, allow access without authentication
                return NextResponse.next();
            } catch {
                // Token is invalid or expired
                return NextResponse.redirect(new URL('/forgot-password?error=expired-link', request.url));
            }
        }



        // No access token and no valid reset token, redirect to login
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }


    // Rule 3 : User is trying to access open public route
    if (routerOwner === null) {
        return NextResponse.next();
    }

    // Rule 1 & 2 for open public routes and auth routes

    if (!accessToken) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }


    // Rule 5 : User is trying to access common protected route
    if (routerOwner === "COMMON") {
        return NextResponse.next();
    }

    // Rule 6 : User is trying to access role based protected route
    if (routerOwner === "ADMIN" || routerOwner === "CUSTOMER") {
        if (userRole !== routerOwner) {
            return NextResponse.redirect(new URL(getDefaultDashboardRoute(userRole as UserRole), request.url))
        }
    }

    return NextResponse.next();
}



export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico, sitemap.xml, robots.txt (metadata files)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.well-known).*)',
    ],
}
