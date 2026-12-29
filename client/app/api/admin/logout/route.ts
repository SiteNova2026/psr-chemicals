import { NextRequest } from "next/server";

import { authController } from "../../../../modules/auth/auth.controller";

export async function POST(request: NextRequest) {
    return authController.logout(request);
}