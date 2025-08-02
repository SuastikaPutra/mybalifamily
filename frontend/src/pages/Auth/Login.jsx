import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setMessage('');

        const result = await login(email, password);

        if (result.success) {
            // console.log('Login successful!');
            // Redirect ditangani oleh AuthContext
        } else {
            if (result.errors) {
                setErrors(result.errors);
            }
            setMessage(result.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 pt-24 border-b border-b-gray-300">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-3xl font-bold text-center text-accent mb-6">Login</h2>

                {message && (
                    <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-center">
                        {message}
                    </p>
                )}

                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                        Email:
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
                    />
                    {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email[0]}</p>}
                </div>

                <div className="mb-6">
                    <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
                        Password:
                    </label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
                    />
                    {errors.password && <p className="text-red-500 text-xs italic mt-1">{errors.password[0]}</p>}
                </div>

                <button
                    type="submit"
                    className="bg-primary-color hover:opacity-90 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full transition-opacity duration-300"
                >
                    Login
                </button>

                <p className="text-center text-gray-600 text-sm mt-4">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-primary hover:underline font-bold">
                        Register here
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;