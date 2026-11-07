import { createContext, useContext, useState, useEffect } from "react";
import { logout, me } from "../api/AuthApi.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        me()
            .then((userData) => setUser(userData))
            .catch((error) => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
        } finally {
            setUser(null);
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, isAuthenticated: !!user, loading, handleLogout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);