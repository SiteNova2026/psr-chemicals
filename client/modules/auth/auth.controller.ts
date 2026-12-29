
import "server-only";

import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

import { loginSchema } from "./auth.validator";
import { authService } from "./auth.service";
import { HttpStatus } from "../../utils/constants/http-status";

import {
    ACCESS_COOKIE,
    REFRESH_COOKIE,
    ACCESS_COOKIE_OPTIONS,
    REFRESH_COOKIE_OPTIONS,
} from "../../lib/auth-cookies";

class AuthController {
    async login(request: Request) {
        try {
            const body = await request.json();

            const validatedData = loginSchema.parse(body);

            const forwardedFor = request.headers.get("x-forwarded-for");

            const ipAddress =
                forwardedFor?.split(",")[0]?.trim() ||
                request.headers.get("x-real-ip") ||
                null;

            const userAgent = request.headers.get("user-agent");

            const result = await authService.login(validatedData,{
                ipAddress,
                userAgent,
            });

        
            const response = NextResponse.json(
                {
                    success: true,
                    message: "Login successful",
                    data: {
                        user: result.user,
                    },
                },
                { status: HttpStatus.OK }
            );

            response.cookies.set(
                ACCESS_COOKIE,
                result.accessToken,
                ACCESS_COOKIE_OPTIONS
            );

            response.cookies.set(
                REFRESH_COOKIE,
                result.refreshToken,
                REFRESH_COOKIE_OPTIONS
            );

            return response;
        } catch (error) {
            if (error instanceof ZodError) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Validation failed",
                        errors: error.issues,
                    },
                    { status: HttpStatus.BAD_REQUEST }
                );
            }

            if (
                error instanceof Error &&
                error.message === "Invalid email or password"
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid email or password",
                    },
                    { status: HttpStatus.UNAUTHORIZED }
                );
            }

            console.error("Login error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Internal server error",
                },
                { status: HttpStatus.INTERNAL_SERVER_ERROR }
            );
        }
    }


    async logout(request: NextRequest) {
        try {
            const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

            await authService.logout(refreshToken);

            const response = NextResponse.json({
                success: true,
                message: "Logout successful",
            });

            response.cookies.set(ACCESS_COOKIE, "", {
                ...ACCESS_COOKIE_OPTIONS,
                maxAge: 0,
            });

            response.cookies.set(REFRESH_COOKIE, "", {
                ...REFRESH_COOKIE_OPTIONS,
                maxAge: 0,
            });

            return response;
        } catch (error) {
            console.error("Logout error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Logout failed",
                },
                {
                    status: HttpStatus.INTERNAL_SERVER_ERROR,
                }
            );
        }
    }

    
    async refresh(request: NextRequest) {
        try {
            const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

            if (!refreshToken) {
                return NextResponse.json(
                    { success: false, message: "Refresh token required" },
                    { status: HttpStatus.UNAUTHORIZED }
                );
            }

            const tokens = await authService.refresh(refreshToken);

            const response = NextResponse.json({
                success: true,
                message: "Token refreshed successfully",
            });

            response.cookies.set(
                ACCESS_COOKIE,
                tokens.accessToken,
                ACCESS_COOKIE_OPTIONS
            );

            response.cookies.set(
                REFRESH_COOKIE,
                tokens.refreshToken,
                REFRESH_COOKIE_OPTIONS
            );

            return response;
        } catch (error) {
            console.error("Refresh error:", error);

            const response = NextResponse.json(
                { success: false, message: "Invalid or expired refresh token" },
                { status: HttpStatus.UNAUTHORIZED }
            );

            response.cookies.set(ACCESS_COOKIE, "", {
                ...ACCESS_COOKIE_OPTIONS,
                maxAge: 0,
            });

            response.cookies.set(REFRESH_COOKIE, "", {
                ...REFRESH_COOKIE_OPTIONS,
                maxAge: 0,
            });

            return response;
        }
    }

}

export const authController = new AuthController();
