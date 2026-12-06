import {
    createContext,
    useContext,
    useState
} from 'react';

import { loginUser } from '../api/userApi';

const AuthContext = createContext(null);

function getStoredUser() {
    try {
        return JSON.parse(
            localStorage.getItem('user')
        );
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    );

    const [user, setUser] = useState(getStoredUser);

    const login = async credentials => {
        const data = await loginUser(credentials);

        localStorage.setItem('token', data.token);

        localStorage.setItem(
            'user',
            JSON.stringify(data.user)
        );

        setToken(data.token);
        setUser(data.user);

        return data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            token,
            user,
            login,
            logout,
            isAuthenticated: Boolean(token)
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}