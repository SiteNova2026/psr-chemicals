import Link from "next/link";
import AdminAuthLayout from "../components/admin/AdminAuthLayout";
import authData from "../../public/data/admin/admin-auth.json";

export default function AdminLogin() {
    const copy = authData.login;

    return (
        <AdminAuthLayout
            activeTab="login"
            brand={authData.brand}
            address={authData.address}
            tabs={authData.tabs}
            panel={copy}
        >
            <form className="admin-login-card">
                <h2>{copy.heading}</h2>
                <p className="admin-login-sub">{copy.subTitle}</p>

                <div className="admin-field">
                    <label htmlFor="email">{copy.emailLabel}</label>
                    <div className="admin-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
                        <input id="email" type="email" placeholder={copy.emailPlaceholder} />
                    </div>
                </div>

                <div className="admin-field">
                    <div className="admin-field-row">
                        <label htmlFor="password">{copy.passwordLabel}</label>
                        <Link href="/forgot-password" className="admin-link">{copy.forgotPassword}</Link>
                    </div>
                    <div className="admin-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                        <input id="password" type="password" placeholder={copy.passwordPlaceholder} />
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="admin-input-eye"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
                    </div>
                </div>

                <button className="admin-submit" type="submit">
                    {copy.submit}
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
            </form>
        </AdminAuthLayout>
    );
}