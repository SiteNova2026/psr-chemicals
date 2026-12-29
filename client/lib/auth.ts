
import "server-only";

import { cookies } from "next/headers";

import { ACCESS_COOKIE } from "./auth-cookies";
import { verifyAccessToken } from "./jwt";
import { authRepository } from "../modules/auth/auth.repository";
import { HttpStatus } from "../utils/constants/http-status";


export type AdminRole = "admin" | "super_admin";

export interface AuthenticatedUser {
    id: number;
    name: string;
    email: string;
    role: AdminRole;
}

export type AuthResult =
    | {
        authenticated: true;
        user: AuthenticatedUser;
    }
    | {
        authenticated: false;
        status:
        | typeof HttpStatus.UNAUTHORIZED
        | typeof HttpStatus.FORBIDDEN
        | typeof HttpStatus.INTERNAL_SERVER_ERROR;
        message: string;
    };

export async function getCurrentAdmin(): Promise<AuthResult> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(ACCESS_COOKIE)?.value;

        if (!token) {
            return {
                authenticated: false,
                status: HttpStatus.UNAUTHORIZED,
                message: "Authentication required",
            };
        }

        const payload = await verifyAccessToken(token);

        if (
            !payload ||
            !Number.isSafeInteger(payload.userId) ||
            payload.userId <= 0
        ) {
            return {
                authenticated: false,
                status: HttpStatus.UNAUTHORIZED,
                message: "Invalid or expired access token",
            };
        }

        const user = await authRepository.findUserById(payload.userId);

        if (!user) {
            return {
                authenticated: false,
                status: HttpStatus.UNAUTHORIZED,
                message: "User not found",
            };
        }

        if (user.role !== "admin" && user.role !== "super_admin") {
            return {
                authenticated: false,
                status: HttpStatus.FORBIDDEN,
                message: "Admin permission required",
            };
        }

        return {
            authenticated: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    } catch (error) {
        console.error("Authentication failed:", error);

        return {
            authenticated: false,
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            message: "Unable to verify authentication",
        };
    }
}

export async function requireAdmin(): Promise<AuthenticatedUser> {
    const result = await getCurrentAdmin();

    if (!result.authenticated) {
        throw new Error(result.message);
    }

    return result.user;
}

export async function requireSuperAdmin(): Promise<AuthenticatedUser> {
    const user = await requireAdmin();

    if (user.role !== "super_admin") {
        throw new Error("Super admin permission required");
    }

    return user;
}
