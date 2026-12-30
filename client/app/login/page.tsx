import "../../app/styles/admin/AdminLogin.scss";
import AtomPattern from "../components/common/AtomPattern";
import Link from "next/link";


// faint colours so your existing pattern sits quietly on the green panel
const panelColors = {
    atom: "rgba(255,255,255,.28)",
    accent: "rgba(217,168,79,.75)",
    bond: "rgba(255,255,255,.14)",
    ring: "rgba(217,168,79,.4)",
    ringFill: "rgba(217,168,79,.08)",
};

export default function AdminLogin() {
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
                    <p className="admin-login-eyebrow">Operations &amp; catalogue portal</p>
                    <h1>Precision chemical catalogue &amp; enquiry control.</h1>
                    <p className="admin-login-lede">
                        Manage industrial bulk acids, alkalis, water treatment formulations, industry mappings,
                        and incoming B2B quote requests from one unified workspace.
                    </p>
                </div>

                <div className="admin-login-atoms" aria-hidden="true">
                    <AtomPattern name="hexagon"  />
                </div>

                <p className="admin-login-address">North Korattur, Chennai – 600076</p>
            </aside>

            <section className="admin-login-main">
                <div className="admin-login-box">
                    <div className="admin-login-tabs">
                        <Link href="/login" className="is-active">Login</Link>
                        <Link href="/forgot-password" >Forgot password</Link>
                    </div>

                    <form className="admin-login-card">
                        <h2>Login to Control Centre</h2>
                        <p className="admin-login-sub">Enter your PSR Chemicals administrator credentials.</p>

                        <div className="admin-field">
                            <label htmlFor="email">Work email</label>
                            <div className="admin-input">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
                                <input id="email" type="email" placeholder="name@psrchemicals.in" />
                            </div>
                        </div>

                        <div className="admin-field">
                            <div className="admin-field-row">
                                <label htmlFor="password">Password</label>
                                <Link href="/forgot-password" className="admin-link">Forgot password?</Link>

                            </div>
                            <div className="admin-input">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                                <input id="password" type="password" placeholder="Enter your password" />
                                <svg viewBox="0 0 24 24" aria-hidden="true" className="admin-input-eye"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
                            </div>
                        </div>

                        <label className="admin-check">
                            <input type="checkbox" defaultChecked />
                            <span className="admin-check-box">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                            </span>
                            Keep session active for 8 hours
                        </label>

                        <button className="admin-submit" type="submit">
                            Sign in to Control Centre
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </button>
                    </form>
                </div>
            </section>
        </main>
    );
}