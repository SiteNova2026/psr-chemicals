import api from "../../lib/axios";
import type { LoginInput } from "../../modules/auth/auth.validator";
import type { LoginResponse } from "../../modules/auth/auth.types";
import type { ApiResponse } from "../type/api.types";
import { ROUTES } from "../routes/routes"

export const loginAdmin = async (
    values: LoginInput
): Promise<ApiResponse<LoginResponse>> => {
    const { data } = await api.post<ApiResponse<LoginResponse>>(
        ROUTES.LOGIN,
        values
    );

    return data;
};