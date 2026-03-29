import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import {
    getCurrentSession,
    signInWithEmail,
    signOutUser,
    signUpWithEmail,
} from "../services/authApi";
import { SessionUser } from "../types/auth";

interface AuthContextValue {
    isAuthenticated: boolean;
    isLoading: boolean;
    userEmail: string | null;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<SessionUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            const currentUser = await getCurrentSession();
            setUser(currentUser);
            setIsLoading(false);
        }

        loadUser();
    }, []);

    async function signIn(email: string, password: string) {
        await signInWithEmail(email, password);
        const currentUser = await getCurrentSession();
        setUser(currentUser);
    }

    async function signUp(email: string, password: string) {
        await signUpWithEmail(email, password);
        const currentUser = await getCurrentSession();
        setUser(currentUser);
    }

    async function signOut() {
        await signOutUser();
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated: Boolean(user),
                isLoading,
                userEmail: user ? user.email : null,
                signIn,
                signUp,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
