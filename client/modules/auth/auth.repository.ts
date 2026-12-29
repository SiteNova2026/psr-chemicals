
import "server-only";

import { prisma } from "@/lib/prisma";

class AuthRepository {
    async findUserByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email: email.toLowerCase(),
            },
        });
    }

    async findUserById(id: number) {
        return prisma.user.findUnique({
            where: { id },
        });
    }

    async createRefreshToken(data: {
        userId: number;
        tokenHash: string;
        expiresAt: Date;
    }) {
        return prisma.refreshToken.create({
            data: {
                user_id: data.userId,
                token_hash: data.tokenHash,
                expires_at: data.expiresAt,
            },
        });
    }

    async findRefreshToken(tokenHash: string) {
        return prisma.refreshToken.findUnique({
            where: {
                token_hash: tokenHash,
            },
        });
    }

    async rotateRefreshToken(data: {
        oldTokenHash: string;
        newTokenHash: string;
        userId: number;
        expiresAt: Date;
    }) {
        return prisma.$transaction(async (tx) => {
            // Revoke the old token only if it is still valid.
            const revoked = await tx.refreshToken.updateMany({
                where: {
                    token_hash: data.oldTokenHash,
                    user_id: data.userId,
                    revoked_at: null,
                    expires_at: {
                        gt: new Date(),
                    },
                },
                data: {
                    revoked_at: new Date(),
                },
            });

            if (revoked.count !== 1) {
                return false;
            }

            // Save the replacement token.
            await tx.refreshToken.create({
                data: {
                    user_id: data.userId,
                    token_hash: data.newTokenHash,
                    expires_at: data.expiresAt,
                },
            });

            return true;
        });
    }

    async revokeRefreshToken(tokenHash: string) {
        return prisma.refreshToken.updateMany({
            where: {
                token_hash: tokenHash,
                revoked_at: null,
            },
            data: {
                revoked_at: new Date(),
            },
        });
    }
}

export const authRepository = new AuthRepository();
