import type { ReactNode } from "react";
import Link from "next/link";
import AtomPattern, { lightOnDark } from "../common/AtomPattern";
import "../../styles/admin/AdminLogin.scss";

type PanelCopy = {
    eyebrow: string;
    title: string;
    description: string;
};

type Props = {
    activeTab: "login" | "forgotPassword";
    brand: {
        name: string;
        subTitle: string;
    };
    address: string;
    tabs: {
        login: string;
        forgotPassword: string;
    };
    panel: PanelCopy;
    children: ReactNode;
};

export default function AdminAuthLayout({
    activeTab,
    brand,
    address,
    tabs,
    panel,
    children,
}: Props) {
    return (
        <main className="admin-login">
            <aside className="admin-login-panel">
                <div className="admin-login-brand">
                    <span className="admin-login-logo">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3" /><path d="M7.5 15h9" /></svg>
                    </span>
                    <span className="admin-login-brand-text">
                        <strong>{brand.name}</strong>
                        <small>{brand.subTitle}</small>
                    </span>
                </div>

                <div className="admin-login-pitch">
                    <p className="admin-login-eyebrow">{panel.eyebrow}</p>
                    <h1>{panel.title}</h1>
                    <p className="admin-login-lede">{panel.description}</p>
                </div>

                <div className="admin-login-atoms" aria-hidden="true">
                    <AtomPattern name="diagonal" colors={lightOnDark} />
                </div>

                <p className="admin-login-address">{address}</p>
            </aside>

            <section className="admin-login-main">
                <div className="admin-login-box">
                    <div className="admin-login-tabs">
                        <Link
                            href="/login"
                            className={activeTab === "login" ? "is-active" : undefined}
                        >
                            {tabs.login}
                        </Link>
                        <Link
                            href="/forgot-password"
                            className={activeTab === "forgotPassword" ? "is-active" : undefined}
                        >
                            {tabs.forgotPassword}
                        </Link>
                    </div>

                    {children}
                </div>
            </section>
        </main>
    );
}
