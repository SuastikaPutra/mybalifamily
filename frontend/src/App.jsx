// src/App.jsx
import React, { useEffect, lazy, Suspense } from 'react'; // <--- Tambahkan lazy dan Suspense
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { AuthProvider } from './contexts/AuthContext';
import { LoadingProvider, useLoading } from './contexts/LoadingContext';
import GlobalLoader from './components/common/GlobalLoader/GlobalLoader';
import ScrollToTop from './components/common/ScrollToTop';

import { setupApiInterceptors } from './services/api';

import MainLayout from './layouts/MainLayout';

// =====================================================================
// UBAH IMPOR Halaman agar menggunakan React.lazy()
// =====================================================================
const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ActivityList = lazy(() => import('./pages/ActivityList'));
const ActivityDetail = lazy(() => import('./pages/ActivityDetail'));
const TourDetail = lazy(() => import('./pages/TourDetail'));
const TourPackageDetail = lazy(() => import('./pages/TourPackageDetail'));
const WhyWereDifferent = lazy(() => import('./pages/WhyWereDifferent'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const VerifyEmailNotice = lazy(() => import('./pages/Auth/VerifyEmailNotice'));
const EmailVerifiedSuccess = lazy(() => import('./pages/Auth/EmailVerifiedSuccess'));
const VerifyEmailCallback = lazy(() => import('./pages/Auth/VerifyEmailCallback'));
// =====================================================================

// Komponen Pembungkus untuk Hook useLoading
function AppContent() {
  const { startLoading, stopLoading } = useLoading();

  useEffect(() => {
    setupApiInterceptors(startLoading, stopLoading);
  }, [startLoading, stopLoading]); 

  return (
    // =====================================================================
    // BUNGKUS DENGAN <Suspense>
    // =====================================================================
    <Suspense fallback={<GlobalLoader />}> {/* Gunakan GlobalLoader sebagai fallback */}
        <Routes>
            {/* Semua rute yang menggunakan Navbar dan Footer akan menjadi anak dari MainLayout */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} /> {/* Rute default untuk "/" */}
                <Route path="about-us" element={<AboutUs />} />
                <Route path="activities" element={<ActivityList />} />
                <Route path="activities/:slug" element={<ActivityDetail />} />
                <Route path="tours/:slug" element={<TourDetail />} />
                <Route path="tour-packages/:slug" element={<TourPackageDetail />} />
                <Route path="why-were-different" element={<WhyWereDifferent />} />

                {/* Rute autentikasi juga bisa di dalam MainLayout jika Anda ingin Navbar/Footer terlihat */}
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="verify-email-notice" element={<VerifyEmailNotice />} />
                <Route path="email-verified-success" element={<EmailVerifiedSuccess />} />
                <Route path="verify-email/:id/:hash" element={<VerifyEmailCallback />} />
            </Route>

            {/* Jika ada rute yang TIDAK menggunakan Navbar/Footer (misal: halaman admin terpisah, atau error page tanpa header/footer),
                Anda bisa menambahkannya di luar <Route path="/" element={<MainLayout />}>
            <Route path="/some-other-standalone-page" element={<SomeStandalonePage />} />
            */}
        </Routes>
    </Suspense>
    // =====================================================================
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <LoadingProvider> 
          {/* GlobalLoader di sini akan muncul saat API request dipicu */}
          {/* Untuk loading halaman awal, GlobalLoader di dalam Suspense lebih cocok */}
          <GlobalLoader /> 
          <AppContent /> 
        </LoadingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;