
export interface AdminUser {
    id: number;
    name: string;
    email: string;
    role: "admin" | "super_admin";
}

export interface LoginResponse {
    user: AdminUser;
}