import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE } from "../client/lib/auth-cookies";
import { verifyAccessToken } from "../client/lib/jwt";

export async function proxy(request: NextRequest) {
    const loginUrl = new URL("/login", request.url);

    const token = request.cookies.get(ACCESS_COOKIE)?.value;

    if (!token) {
        return NextResponse.redirect(loginUrl);
    }

    const payload = await verifyAccessToken(token);

    if (
        !payload ||
        !Number.isSafeInteger(payload.userId) ||
        payload.userId <= 0 ||
        !["admin", "super_admin"].includes(payload.role)
    ) {
        const response = NextResponse.redirect(loginUrl);

        response.cookies.set(ACCESS_COOKIE, "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
        });

        return response;
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["api/admin/:path*"],
};