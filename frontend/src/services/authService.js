import api from './api'; // Import instance axios yang sudah dikonfigurasi

const authService = {
    // Fungsi untuk mendapatkan CSRF cookie dari Laravel Sanctum
    // Harus dipanggil sebelum login atau POST request yang dilindungi CSRF
    getCsrfCookie: async () => {
        try {
            await api.get('/sanctum/csrf-cookie');
            return { success: true };
        } catch (error) {
            console.error("Failed to get CSRF cookie:", error.response?.data || error.message);
            return { success: false, message: 'Failed to initialize session.' };
        }
    },

    // Fungsi untuk melakukan registrasi
    register: async (name, email, password, password_confirmation) => {
        try {
            // Panggil CSRF cookie sebelum register
            const csrfResponse = await authService.getCsrfCookie();
            if (!csrfResponse.success) {
                return csrfResponse; // Mengembalikan error jika gagal mendapatkan cookie
            }

            const response = await api.post('/api/register', {
                name,
                email,
                password,
                password_confirmation,
            });
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                errors: error.response?.data?.errors,
                message: error.response?.data?.message || 'Registration failed',
            };
        }
    },

    resendEmailVerification: async () => {
        try {
            // Ini adalah POST request, jadi kita perlu CSRF token
            const csrfResponse = await authService.getCsrfCookie();
            if (!csrfResponse.success) {
                return csrfResponse;
            }

            const response = await api.post('/api/email/verification-notification');
            return { success: true, message: response.data.message };
        } catch (error) {
            console.error("Failed to resend email verification:", error.response?.data || error.message);
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to resend verification email. Please try again.',
            };
        }
    },

    // Fungsi untuk melakukan login
    login: async (email, password) => {
        try {
            // Panggil CSRF cookie sebelum login
            const csrfResponse = await authService.getCsrfCookie();
            if (!csrfResponse.success) {
                return csrfResponse; // Mengembalikan error jika gagal mendapatkan cookie
            }

            const response = await api.post('/api/login', {
                email,
                password,
            });
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                errors: error.response?.data?.errors,
                message: error.response?.data?.message || 'Login failed. Please check your credentials.',
            };
        }
    },

    // Fungsi untuk melakukan logout
    logout: async () => {
        try {
            // Logout request juga harus dilindungi CSRF atau menggunakan token yang valid
            // karena ini POST request.
            await api.post('/api/logout');
            return { success: true, message: 'Logged out successfully.' };
        } catch (error) {
            console.error('Logout API error:', error.response?.data || error.message);
            return { success: false, message: 'Logout failed.' };
        }
    },

    // Fungsi untuk mendapatkan data user yang sedang login
    getAuthUser: async () => {
        try {
            const response = await api.get('/api/user');
            return { success: true, data: response.data };
        } catch (error) {
            console.error('Fetch authenticated user error:', error.response?.data || error.message);
            return { success: false, message: 'Failed to fetch user data.' };
        }
    }
};

export default authService;