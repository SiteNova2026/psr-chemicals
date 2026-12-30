"use client";
import axios from "axios";
import { FormEvent, useState } from "react";
import AdminAuthLayout from "../components/admin/AdminAuthLayout";
import authData from "../../public/data/admin/admin-auth.json";
import { useNavigation } from "../../utils/navigation/useNavigation";
import { loginAdmin } from "../../utils/api/userapi"
import { validateLogin } from "../../utils/validation/validateLogin"


export default function AdminLogin() {
    const copy = authData.login;
    const { goToForgotPassword, goToDashboard } = useNavigation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const errors = validateLogin({ email, password });
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await loginAdmin({ email, password });

            if (response.success) {
                goToDashboard();
                return;
            }

            setError(response.message || "Unable to sign in");
        } catch (submitError) {
            if (axios.isAxiosError<{ message?: string }>(submitError)) {
                setError(submitError.response?.data?.message || submitError.message);
            } else {
                setError("Unable to sign in");
            }
        } finally {
            setIsSubmitting(false);
        }
    };




    return (
        <AdminAuthLayout
            activeTab="login"
            brand={authData.brand}
            address={authData.address}
            tabs={authData.tabs}
            panel={copy}
        >
            <form className="admin-login-card" onSubmit={handleSubmit}>
                <h2>{copy.heading}</h2>
                <p className="admin-login-sub">{copy.subTitle}</p>

                <div className="admin-field">
                    <label htmlFor="email">{copy.emailLabel}</label>
                    <div className="admin-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => {
                                const nextEmail = event.target.value;
                                setEmail(nextEmail);
                                setFieldErrors((current) => ({
                                    ...current,
                                    email: validateLogin({ email: nextEmail, password }).email,
                                }));
                            }}
                            placeholder={copy.emailPlaceholder}
                            autoComplete="email"
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={fieldErrors.email ? "email-error" : undefined}
                        />
                    </div>
                    {fieldErrors.email && <p className="admin-field-error" id="email-error" role="alert">{fieldErrors.email}</p>}
                </div>

                <div className="admin-field">
                    <div className="admin-field-row">
                        <label htmlFor="password">{copy.passwordLabel}</label>
                        <button className="admin-link" type="button" onClick={goToForgotPassword}>
                            {copy.forgotPassword}
                        </button>
                    </div>
                    <div className="admin-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => {
                                const nextPassword = event.target.value;
                                setPassword(nextPassword);
                                setFieldErrors((current) => ({
                                    ...current,
                                    password: validateLogin({ email, password: nextPassword }).password,
                                }));
                            }}
                            placeholder={copy.passwordPlaceholder}
                            autoComplete="current-password"
                            aria-invalid={Boolean(fieldErrors.password)}
                            aria-describedby={fieldErrors.password ? "password-error" : undefined}
                        />
                        <button
                            type="button"
                            className="admin-input-eye"
                            onClick={() => setShowPassword((current) => !current)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            aria-pressed={showPassword}
                        >
                            {showPassword ? (
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 4.2A11 11 0 0122 12a12.7 12.7 0 01-2.1 2.8M6.1 6.1A12.7 12.7 0 002 12s3.6 6.5 10 6.5a10.7 10.7 0 005.1-1.3" /></svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
                            )}
                        </button>
                    </div>
                    {fieldErrors.password && <p className="admin-field-error" id="password-error" role="alert">{fieldErrors.password}</p>}
                </div>

                {error && <p className="admin-login-error" role="alert">{error}</p>}

                <button className="admin-submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Signing in..." : copy.submit}
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
            </form>
        </AdminAuthLayout>
    );
}