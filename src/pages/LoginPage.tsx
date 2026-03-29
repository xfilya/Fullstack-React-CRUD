import { ChangeEvent, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn, signUp, isAuthenticated } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mode, setMode] = useState<"login" | "register">("login");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const redirectTo = (location.state as { from?: string } | null)?.from ?? "/admin";

    useEffect(() => {
        if (isAuthenticated) {
            navigate(redirectTo, { replace: true });
        }
    }, [isAuthenticated, navigate, redirectTo]);

    async function handleSubmit(event: ChangeEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            if (mode === "login") {
                await signIn(email, password);
            } else {
                await signUp(email, password);
            }

            navigate(redirectTo, { replace: true });
        } catch (submitError) {
            if (submitError instanceof Error) {
                setError(submitError.message);
            } else {
                setError("Произошла ошибка.");
            }
        }

        setIsSubmitting(false);
    }

    return (
        <div className="container narrow-container">
            <section className="section-card">
                <span className="eyebrow">Auth</span>
                <h1>{mode === "login" ? "Вход" : "Регистрация"}</h1>
                <p>Любой зарегистрированный пользователь может открыть админ-панель.</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <label className="field">
                        <span>Email</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="student@example.com"
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Пароль</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Минимум 6 символов"
                            minLength={6}
                            required
                        />
                    </label>

                    {error ? <p className="error-text field-wide">{error}</p> : null}

                    <div className="field-wide">
                        <button type="submit" className="primary-button" disabled={isSubmitting}>
                            {isSubmitting
                                ? "Отправляем..."
                                : mode === "login"
                                  ? "Войти"
                                  : "Зарегистрироваться"}
                        </button>
                    </div>
                </form>

                <button
                    type="button"
                    className="text-button"
                    onClick={() => setMode(mode === "login" ? "register" : "login")}
                >
                    {mode === "login"
                        ? "Нет аккаунта? Зарегистрироваться"
                        : "Уже есть аккаунт? Войти"}
                </button>
            </section>
        </div>
    );
}
