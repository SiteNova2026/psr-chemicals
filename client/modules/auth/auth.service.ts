
import "server-only";
import argon2 from "argon2";

import { authRepository } from "./auth.repository";
import {
    generateAccessToken,
    generateRefreshToken,
} from "../../lib/jwt";

import { hashToken } from "../../lib/token-hash";

import type { LoginInput } from "./auth.validator";
import { verifyRefreshToken } from "../../lib/jwt";

class AuthService {
    async login(input: LoginInput) {
        const email = input.email.toLowerCase();

        // 1. Find user
        const user = await authRepository.findUserByEmail(email);

        if (!user) {
            throw new Error("Invalid email or password");
        }

        // 2. Verify password
        const isPasswordValid = await argon2.verify(
            user.password,
            input.password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }

        // 3. Verify allowed role
        if (user.role !== "admin" && user.role !== "super_admin") {
            throw new Error("Admin access required");
        }

        // 4. Generate JWT tokens
        const payload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };

        const accessToken = await generateAccessToken(payload);
        const refreshToken = await generateRefreshToken(payload);

        // 5. Hash refresh token
        const tokenHash = hashToken(refreshToken);

        // 6. Save refresh token hash
        await authRepository.createRefreshToken({
            userId: user.id,
            tokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });

        // 7. Return safe user information and tokens
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            accessToken,
            refreshToken,
        };
    }

    async refresh(refreshToken: string) {
        const payload = await verifyRefreshToken(refreshToken);

        if (
            !payload ||
            !Number.isSafeInteger(payload.userId) ||
            payload.userId <= 0
        ) {
            throw new Error("Invalid or expired refresh token");
        }

        const oldTokenHash = hashToken(refreshToken);

        const storedToken =
            await authRepository.findRefreshToken(oldTokenHash);

        if (
            !storedToken ||
            storedToken.user_id !== payload.userId ||
            storedToken.revoked_at ||
            storedToken.expires_at <= new Date()
        ) {
            throw new Error("Invalid or expired refresh token");
        }

        const user = await authRepository.findUserById(payload.userId);

        if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
            throw new Error("User not authorized");
        }

        const newPayload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };

        const accessToken = await generateAccessToken(newPayload);
        const newRefreshToken = await generateRefreshToken(newPayload);

        const rotated = await authRepository.rotateRefreshToken({
            oldTokenHash,
            newTokenHash: hashToken(newRefreshToken),
            userId: user.id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });

        if (!rotated) {
            throw new Error("Refresh token has already been used");
        }

        return { accessToken, refreshToken: newRefreshToken };
    }

    async logout(refreshToken?: string) {
        if (!refreshToken) return;

        const tokenHash = hashToken(refreshToken);

        await authRepository.revokeRefreshToken(tokenHash);
    }
}

export const authService = new AuthService();
