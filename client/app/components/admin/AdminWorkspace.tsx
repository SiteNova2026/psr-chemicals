"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import api from "../../../lib/axios";
import type { AuthenticatedUser } from "../../../lib/auth";
import { useNavigation } from "../../../utils/navigation/useNavigation";
import { ROUTES } from "../../../utils/routes/routes";
import "../../styles/admin/AdminWorkspace.scss";

type Props = {
    admin: AuthenticatedUser;
    children: ReactNode;
};

const navigation = [
    { label: "Dashboard", href: ROUTES.GETDASHBOARDPAGE, icon: "grid", group: "Overview", description: "Operations Overview" },
    { label: "Products", href: ROUTES.GETPRODUCTPAGE, icon: "box", group: "Catalogue", description: "Catalogue Management" },
    { label: "Categories", href: ROUTES.GETCATEGORIESPAGE, icon: "shapes", group: "Catalogue", description: "Product Classification" },
    { label: "Enquiries", href: ROUTES.GETENQUIRIESPAGE, icon: "inbox", group: "Operations", description: "Quote Requests & Follow-ups" },
    { label: "Profile & Settings", href: ROUTES.GETPROFILESETTINGS, icon: "settings", group: "Operations", description: "Account & Office Config" },
];

function Icon({ name }: { name: string }) {
    const paths: Record<string, ReactNode> = {
        grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
        box: <><path d="M4 5h16v15H4z" /><path d="M4 9h16M8 3v4m8-4v4" /></>,
        shapes: <><path d="m12 3 3 5H9l3-5Z" /><circle cx="7" cy="16" r="3" /><rect x="13" y="13" width="7" height="6" rx="1" /></>,
        inbox: <><path d="M4 5h16v14H4z" /><path d="M4 13h4l2 3h4l2-3h4" /></>,
        settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L5.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1L9 7.4h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" transform="translate(1 -1) scale(.92)" /></>,
        bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
        logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
        flask: <><path d="M9 3h6M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3" /><path d="M7.5 15h9" /></>,
        plus: <><path d="M12 5v14M5 12h14" /></>,
    };

    return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name] ?? paths.grid}</svg>;
}

export default function AdminWorkspace({ admin, children }: Props) {
    const pathname = usePathname();
    const { goToLogin } = useNavigation();
    const [signingOut, setSigningOut] = useState(false);
    const [noticeOpen, setNoticeOpen] = useState(false);
    const currentPage = navigation.find((item) => item.href === pathname);
    const initials = admin.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const isStandaloneCreatePage = pathname === ROUTES.GETADDPRODUCTS || pathname === ROUTES.GETADDCATEGORIES;

    const signOut = async () => {
        setSigningOut(true);
        try {
            await api.post(ROUTES.LOGOUT);
        } finally {
            goToLogin();
        }
    };

    if (isStandaloneCreatePage) {
        return <div className="admin-standalone">{children}</div>;
    }

    return (
        <div className="admin-workspace">
            <aside className="admin-sidebar">
                <Link className="admin-brand" href={ROUTES.GETDASHBOARDPAGE} aria-label="PSR Chemicals dashboard">
                    <span className="admin-brand-mark"><Icon name="flask" /></span>
                    <span className="admin-brand-copy"><strong>PSR Chemicals</strong><small>Control Centre</small></span>
                </Link>
                <nav className="admin-nav" aria-label="Admin navigation">
                    {["Overview", "Catalogue", "Operations"].map((group) => (
                        <div className="admin-nav-group" key={group}>
                            <span className="admin-nav-label">{group}</span>
                            {navigation.filter((item) => item.group === group).map((item) => (
                                <Link className={`admin-nav-link${pathname === item.href ? " is-active" : ""}`} href={item.href} key={item.href}>
                                    <Icon name={item.icon} /><span>{item.label}</span>
                                </Link>
                            ))}
                        </div>
                    ))}
                </nav>
                <div className="admin-sidebar-footer">
                    <button className="admin-signout" onClick={signOut} disabled={signingOut} type="button">
                        <Icon name="logout" />{signingOut ? "Signing out..." : "Sign out"}
                    </button>
                </div>
            </aside>
            <div className="admin-main-column">
                <header className="admin-topbar">
                    <div className="admin-breadcrumb"><strong>{currentPage?.label ?? "Dashboard"}</strong><span>/</span><small>{currentPage?.description ?? "Operations Overview"}</small></div>
                    <div className="admin-top-actions">
                        <button className="admin-navbar-signout" type="button" onClick={signOut} disabled={signingOut} aria-label="Sign out">
                            <Icon name="logout" /><span>{signingOut ? "Signing out..." : "Sign out"}</span>
                        </button>
                        <div className="admin-notice-wrap">
                            <button className="admin-icon-button" type="button" aria-label="Notifications" aria-expanded={noticeOpen} onClick={() => setNoticeOpen((open) => !open)}>
                                <Icon name="bell" /><i />
                            </button>
                            {noticeOpen && <div className="admin-notice-popover">You are all caught up.</div>}
                        </div>
                        <div className="admin-user-chip"><span className="admin-avatar">{initials}</span><span><strong>{admin.name}</strong><small>{admin.role === "super_admin" ? "Super Admin" : "Admin"}</small></span></div>
                    </div>
                </header>
                <main className="admin-content">{children}</main>
            </div>
        </div>
    );
}

