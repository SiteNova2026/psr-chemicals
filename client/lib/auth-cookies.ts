
import "server-only";
import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

const isProduction = process.env.NODE_ENV === "production";

export const ACCESS_COOKIE = "psr_access_token";
export const REFRESH_COOKIE = "psr_refresh_token";

export const ACCESS_COOKIE_OPTIONS: Partial<ResponseCookie> = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 15 * 60,
};

export const REFRESH_COOKIE_OPTIONS: Partial<ResponseCookie> = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/api/admin",
    maxAge: 7 * 24 * 60 * 60,
};
