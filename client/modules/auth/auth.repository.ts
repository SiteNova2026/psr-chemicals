
import "server-only";

import { prisma } from "@/lib/prisma";
import { getDeviceInfo } from "../../lib/device-info";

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
        loginLogId: bigint;
        tokenHash: string;
        expiresAt: Date;
    }) {
        return prisma.refreshToken.create({
            data: {
                user_id: data.userId,
                login_log_id: data.loginLogId,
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
            const oldToken = await tx.refreshToken.findFirst({
                where: {
                    token_hash: data.oldTokenHash,
                    user_id: data.userId,
                    revoked_at: null,
                    expires_at: { gt: new Date() },
                },
                select: {
                    id: true,
                    login_log_id: true,
                },
            });

            if (!oldToken) return false;

            const revoked = await tx.refreshToken.updateMany({
                where: {
                    id: oldToken.id,
                    revoked_at: null,
                },
                data: {
                    revoked_at: new Date(),
                },
            });

            if (revoked.count !== 1) return false;

            await tx.refreshToken.create({
                data: {
                    user_id: data.userId,
                    login_log_id: oldToken.login_log_id,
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

    async createLoginLog(data: {
        userId: number;
        ipAddress: string | null;
        deviceName: string | null;
        deviceType: string | null;
        browser: string | null;
        browserVersion: string | null;
        operatingSystem: string | null;
        osVersion: string | null;
        userAgent: string | null;
    }) {
        return prisma.loginLog.create({
            data: {
                user_id: data.userId,
                ip_address: data.ipAddress,
                device_name: data.deviceName,
                device_type: data.deviceType,
                browser: data.browser,
                browser_version: data.browserVersion,
                operating_system: data.operatingSystem,
                os_version: data.osVersion,
                user_agent: data.userAgent,
                login_status: "success",
            },
        });
    }

    async createFailedLoginLog(data: {
        userId?: number | null;
        ipAddress: string | null;
        userAgent: string | null;
        failureReason: string;
    }) {
        const deviceInfo = getDeviceInfo(data.userAgent);

        if (!data.userId) {
            return null;
        }

        return prisma.loginLog.create({
            data: {
                user_id: data.userId,
                ip_address: data.ipAddress,
                device_name: deviceInfo.deviceName,
                device_type: deviceInfo.deviceType,
                browser: deviceInfo.browser,
                browser_version: deviceInfo.browserVersion,
                operating_system: deviceInfo.operatingSystem,
                os_version: deviceInfo.osVersion,
                user_agent: data.userAgent,
                login_status: "failed",
                failure_reason: data.failureReason,
            },
        });
    }

    async logoutSession(tokenHash: string) {
        return prisma.$transaction(async (tx) => {
            const token = await tx.refreshToken.findFirst({
                where: {
                    token_hash: tokenHash,
                    revoked_at: null,
                },
                select: {
                    id: true,
                    login_log_id: true,
                },
            });

            if (!token) {
                return false;
            }

            const revoked = await tx.refreshToken.updateMany({
                where: {
                    id: token.id,
                    revoked_at: null,
                },
                data: {
                    revoked_at: new Date(),
                },
            });

            if (revoked.count !== 1) {
                return false;
            }

            if (token.login_log_id) {
                await tx.loginLog.update({
                    where: {
                        id: token.login_log_id,
                    },
                    data: {
                        logout_at: new Date(),
                    },
                });
            }

            return true;
        });
    }
}

export const authRepository = new AuthRepository();
