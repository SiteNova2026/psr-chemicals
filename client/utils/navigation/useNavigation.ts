"use client";
import { useRouter } from "next/navigation";
import { ROUTES } from "../routes/routes"

export function useNavigation() {
    const router = useRouter();

    return {
        goToHome: () => router.push(ROUTES.GETHOME),
        goToLogin: () => router.push(ROUTES.GETLOGINPAGE),
        goToForgotPassword: () => router.push(ROUTES.GETFORGOTPASSWORD),
        goToDashboard: () => router.push(ROUTES.GETDASHBOARDPAGE),
    };
}
