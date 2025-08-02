// src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [emailVerificationMessage, setEmailVerificationMessage] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = async () => {
            const storedToken = localStorage.getItem('authToken');
            if (storedToken) {
                setToken(storedToken);
                const result = await authService.getAuthUser();
                if (result.success) {
                    setUser(result.data.user);
                } else {
                    console.warn("Auth token found but not valid. Clearing local storage.");
                    localStorage.removeItem('authToken');
                    localStorage.removeItem('user');
                    setToken(null);
                    setUser(null);
                }
            }
        };

        initializeAuth();
    }, []);

    const register = async (name, email, password, password_confirmation) => {
        const result = await authService.register(name, email, password, password_confirmation);
        if (result.success) {
            localStorage.setItem('authToken', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            setToken(result.data.token);
            setUser(result.data.user);
            setEmailVerificationMessage('Pendaftaran berhasil! Tautan verifikasi telah dikirim ke email Anda. Silakan cek kotak masuk Anda.');
            navigate('/verify-email-notice');
        }
        return result;
    };

    const login = async (email, password) => {
        const result = await authService.login(email, password);
        if (result.success) {
            localStorage.setItem('authToken', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            setToken(result.data.token);
            setUser(result.data.user);
            navigate('/');
        }
        return result;
    };

    const logout = async () => {
        await authService.logout();
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        navigate('/login');
    };

    const resendEmailVerification = async () => {
        const result = await authService.resendEmailVerification();
        if (result.success) {
            setEmailVerificationMessage(result.message);
        } else {
            setEmailVerificationMessage(result.message || 'Gagal mengirim ulang email verifikasi.');
        }
        return result;
    };

    const isAuthenticated = !!token && !!user;

    const authContextValue = {
        user,
        token,
        isAuthenticated,
        register,
        login,
        logout,
        resendEmailVerification,
        emailVerificationMessage,
        setEmailVerificationMessage,
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
};