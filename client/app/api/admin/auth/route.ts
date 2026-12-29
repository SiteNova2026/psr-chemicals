import { authController } from "../../../../modules/auth/auth.controller";

export async function POST(request: Request) {
    return authController.login(request);
}