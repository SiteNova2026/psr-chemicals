import Link from "next/link";
import "../../app/styles/admin/AdminLogin.scss";
import AtomPattern from "../components/common/AtomPattern";

const panelColors = {
    atom: "rgba(255,255,255,.28)",
    accent: "rgba(217,168,79,.75)",
    bond: "rgba(255,255,255,.14)",
    ring: "rgba(217,168,79,.4)",
    ringFill: "rgba(217,168,79,.08)",
};

export default function AdminForgotPassword() {
    return (
        <main className="admin-login">
            <aside className="admin-login-panel">
                <div className="admin-login-brand">
                    <span className="admin-login-logo">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3" /><path d="M7.5 15h9" /></svg>
                    </span>
                    <span className="admin-login-brand-text">
                        <strong>PSR Chemicals</strong>
                        <small>Admin Control Centre</small>
                    </span>
                </div>

                <div className="admin-login-pitch">
                    <p className="admin-login-eyebrow">Account recovery</p>
                    <h1>Secure access recovery for PSR admins.</h1>
                    <p className="admin-login-lede">
                        Verify your registered PSR Chemicals email address to receive a time-limited password reset link.
                    </p>
                </div>

                <div className="admin-login-atoms" aria-hidden="true">
                    <AtomPattern name="hexagon" colors={panelColors} />
                </div>

                <p className="admin-login-address">North Korattur, Chennai – 600076</p>
            </aside>

            <section className="admin-login-main">
                <div className="admin-login-box">
                    <div className="admin-login-tabs">
                        <Link href="/login">Login</Link>
                        <Link href="/forgot-password" className="is-active">Forgot password</Link>
                    </div>

                    <form className="admin-login-card">
                        <Link href="/login" className="admin-back-link">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                            Back to login
                        </Link>

                        <div className="admin-login-heading">
                            <h2>Forgot password</h2>
                            <p className="admin-login-sub">
                                Enter your registered admin email to receive a password reset link.
                            </p>
                        </div>

                        <div className="admin-field">
                            <label htmlFor="reset-email">Administrator email</label>
                            <div className="admin-input">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
                                <input id="reset-email" type="email" placeholder="name@psrchemicals.in" />
                            </div>
                        </div>

                        <div className="admin-actions">
                            <button className="admin-submit" type="submit">Send reset link</button>
                            <Link href="/forgot-password" className="admin-submit admin-submit-outline">
                                Continue to reset password
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                            </Link>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}