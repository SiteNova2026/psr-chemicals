
import "server-only";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const accessSecret = process.env.JWT_ACCESS_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if (!accessSecret || !refreshSecret) {
    throw new Error("JWT secrets are not configured");
}

const ACCESS_KEY = new TextEncoder().encode(accessSecret);
const REFRESH_KEY = new TextEncoder().encode(refreshSecret);

export interface JwtPayload extends JWTPayload {
    userId: number;
    email: string;
    role: "admin" | "super_admin";
}

export async function generateAccessToken(payload: JwtPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("15m")
        .sign(ACCESS_KEY);
}

export async function generateRefreshToken(payload: JwtPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(REFRESH_KEY);
}

export async function verifyAccessToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, ACCESS_KEY, {
            algorithms: ["HS256"],
        });
        return payload as unknown as JwtPayload;
    } catch {
        return null;
    }
}

export async function verifyRefreshToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, REFRESH_KEY, {
            algorithms: ["HS256"],
        });
        return payload as unknown as JwtPayload;
    } catch {
        return null;
    }
}
