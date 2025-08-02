import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const VerifyEmailNoticePage = () => {
    const { user, emailVerificationMessage, resendEmailVerification, setEmailVerificationMessage } = useAuth();
    const [resendStatus, setResendStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false); // Changed to useState for proper loading state management

    useEffect(() => {
        const timer = setTimeout(() => {
            setEmailVerificationMessage(null);
        }, 10000); // Message disappears after 10 seconds

        return () => clearTimeout(timer);
    }, [emailVerificationMessage, setEmailVerificationMessage]);

    const handleResend = async () => {
        setIsLoading(true); // Set loading to true when resend starts
        setResendStatus(''); // Clear previous status
        const result = await resendEmailVerification();
        if (result.success) {
            setResendStatus('A new verification link has been sent!');
        } else {
            setResendStatus(result.message || 'Failed to resend.');
        }
        setIsLoading(false); // Set loading to false after resend attempt
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                    <p className="text-lg text-red-500">You do not have an active session. Please log in or register.</p>
                    <Link to="/login" className="mt-4 inline-block text-blue-600 hover:underline">Log In</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 pt-24">
            <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md mx-auto font-text">
                <h2 className="font-heading text-2xl font-bold mb-4 text-accent">Verify Your Email</h2>
                <p className="text-accent font-text mb-4">
                    Thank you for signing up, **{user.name}**!
                </p>
                <p className="text-accent font-text mb-6">
                    We've sent a verification link to your email: <strong className="text-blue-600">{user.email}</strong>.
                    Please check your inbox (or spam folder) to activate your account.
                </p>

                {/* {emailVerificationMessage && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{emailVerificationMessage}</span>
                    </div>
                )} */}

                {resendStatus && (
                    <div className={`px-4 py-2 rounded mb-4 ${resendStatus.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                        {resendStatus}
                    </div>
                )}

                <p className="text-accent font-text mb-4">Didn't receive the email?</p>
                <button
                    onClick={handleResend}
                    disabled={isLoading}
                    className={`px-6 py-3 rounded-md text-white font-semibold transition duration-300 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary-color hover:bg-primary-dark'}`}
                >
                    {isLoading ? 'Resending...' : 'Resend Verification Link'}
                </button>
            </div>
        </div>
    );
};

export default VerifyEmailNoticePage;