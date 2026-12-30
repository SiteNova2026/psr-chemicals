import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "../../lib/auth";
import AdminWorkspace from "../components/admin/AdminWorkspace";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<div className="admin-route-loading" role="status">Loading control centre...</div>}>
            <AuthenticatedAdminLayout>{children}</AuthenticatedAdminLayout>
        </Suspense>
    );
}

async function AuthenticatedAdminLayout({ children }: { children: ReactNode }) {
    const result = await getCurrentAdmin();

    if (!result.authenticated) {
        redirect("/login");
    }

    return <AdminWorkspace admin={result.user}>{children}</AdminWorkspace>;
}