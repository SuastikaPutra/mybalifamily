// src/components/Auth/VerifyEmailCallbackPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../services/api'; 

const VerifyEmailCallbackPage = () => {
    const { id, hash } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState('Verifying email...');
    const [error, setError] = useState(null);

    useEffect(() => {
        const verifyEmail = async () => {
            const expires = searchParams.get('expires');
            const signature = searchParams.get('signature');

            if (!id || !hash || !expires || !signature) {
                setError('Tautan verifikasi tidak lengkap atau tidak valid.');
                setStatus('Verifikasi gagal.');
                return;
            }

            try {
                const response = await api.get(
                    `/api/email/verify/${id}/${hash}?expires=${expires}&signature=${signature}`
                );

                if (response.status === 200) {
                    setStatus('Email berhasil diverifikasi! Mengarahkan...');
                    setTimeout(() => {
                        navigate('/email-verified-success'); // Arahkan ke halaman sukses di frontend Anda
                    }, 2000);
                }
            } catch (err) {
                console.error('Error verifying email:', err);
                let errorMessage = 'An error occurred while verifying your email.'; // Default error message

                if (err.response && err.response.data) {
                    // Cek pesan spesifik dari backend
                    if (err.response.data.message === 'Unauthenticated.') {
                        // Ini adalah kasus yang Anda inginkan untuk dikustomisasi!
                        errorMessage = 'Please log in to verify your email. If you just registered, your account is awaiting verification.';
                    } else if (err.response.data.message) {
                        // Jika ada pesan error lain dari backend
                        errorMessage = err.response.data.message;
                    } else if (err.response.status === 403) {
                        // Kode status 403 (Forbidden) bisa juga berarti link sudah tidak valid atau user tidak berhak
                        errorMessage = 'The verification link is invalid or has expired. Please try resending the link from your profile.';
                    } else if (err.response.status === 401) {
                         // Kode status 401 (Unauthorized) juga bisa berarti unauthenticated
                        errorMessage = 'You need to be logged in to complete this action. Please log in.';
                    }
                }

                setError(errorMessage);
                setStatus('Verification failed.');
            }
        };

        verifyEmail();
    }, [id, hash, searchParams, navigate]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 pt-24">
            <div className="bg-white p-8 rounded-lg shadow-md text-center font-text">
                <h2 className="text-2xl font-heading font-bold mb-4">{status}</h2>
                {error && <p className="text-red-500">{error}</p>}
                {!error && status.includes('Mengarahkan') && (
                    <p className="text-gray-600 mt-4">Anda akan diarahkan ke halaman utama.</p>
                )}
            </div>
        </div>
    );
};

export default VerifyEmailCallbackPage;