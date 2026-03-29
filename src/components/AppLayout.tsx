import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AppLayout.css";

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

export function AppLayout() {
    const { isAuthenticated, signOut, userEmail } = useAuth();

    return (
        <div className="app-shell">
            <header className="site-header">
                <div className="container site-header-inner">
                    <NavLink to="/" className="brand">
                        Abstract Shop
                    </NavLink>

                    <nav className="site-nav">
                        <NavLink to="/" end className={navLinkClassName}>
                            Главная
                        </NavLink>
                        <NavLink to="/catalog" className={navLinkClassName}>
                            Каталог
                        </NavLink>
                        <NavLink to="/about" className={navLinkClassName}>
                            О нас
                        </NavLink>
                        <NavLink to="/admin" className={navLinkClassName}>
                            Админ-панель
                        </NavLink>
                    </nav>

                    <div className="auth-box">
                        {isAuthenticated ? (
                            <>
                                <span className="auth-email">{userEmail}</span>
                                <button type="button" className="ghost-button" onClick={signOut}>
                                    Выйти
                                </button>
                            </>
                        ) : (
                            <NavLink to="/login" className="primary-button small-button">
                                Войти
                            </NavLink>
                        )}
                    </div>
                </div>
            </header>

            <main className="page-content">
                <Outlet />
            </main>

            <footer className="site-footer">
                <div className="container site-footer-inner" 
                style={{display: "flex", alignItems: "center", justifyContent: "center"}}>
                    <div>ГБПОУ Колледж "Царицыно". Все права защищены.</div>
                </div>
            </footer>
        </div>
    );
}
