"use client";
import { useRouter } from "next/navigation";
import { ROUTES } from "../routes/routes"

export function useNavigation() {
    const router = useRouter();

    return {
        goToHome: () => router.push(ROUTES.GETHOME),
        goToLogin: () => router.push(ROUTES.GETLOGINPAGE),
        goToLoginReplace: () => router.replace(ROUTES.GETLOGINPAGE),
        goToForgotPassword: () => router.push(ROUTES.GETFORGOTPASSWORD),
        goToDashboard: () => router.push(ROUTES.GETDASHBOARDPAGE),
        goToProducts: () => router.push(ROUTES.GETPRODUCTPAGE),
        goToCategories: () => router.push(ROUTES.GETCATEGORIESPAGE),
        goToProfile: () => router.push(ROUTES.GETPROFILESETTINGS),
        goToEnquiries: () => router.push(ROUTES.GETENQUIRIESPAGE),
        goTOAddProduct: () => router.push(ROUTES.GETADDPRODUCTS),
        goTOAddCategories: () => router.push(ROUTES.GETADDCATEGORIES),

    };
}
