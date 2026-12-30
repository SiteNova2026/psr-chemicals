"use client";

import Link from "next/link";
import AdminAuthLayout from "../components/admin/AdminAuthLayout";
import authData from "../../public/data/admin/admin-auth.json";
import { useNavigation } from "../../utils/navigation/useNavigation";

export default function AdminForgotPassword() {
    const copy = authData.forgotPassword;
    const { goToLogin } = useNavigation();

    return (
        <AdminAuthLayout
            activeTab="forgotPassword"
            brand={authData.brand}
            address={authData.address}
            tabs={authData.tabs}
            panel={copy}
        >
            <form className="admin-login-card">
                <button type="button" className="admin-back-link" onClick={goToLogin}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                    {copy.backToLogin}
                </button>

                <div className="admin-login-heading">
                    <h2>{copy.heading}</h2>
                    <p className="admin-login-sub">{copy.subTitle}</p>
                </div>

                <div className="admin-field">
                    <label htmlFor="reset-email">{copy.emailLabel}</label>
                    <div className="admin-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
                        <input id="reset-email" type="email" placeholder={copy.emailPlaceholder} />
                    </div>
                </div>

                <div className="admin-actions">
                    <button className="admin-submit" type="submit">{copy.sendReset}</button>
                    <Link href="/forgot-password" className="admin-submit admin-submit-outline">
                        {copy.continueReset}
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                </div>
            </form>
        </AdminAuthLayout>
    );
}