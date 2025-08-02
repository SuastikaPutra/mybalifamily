// src/layouts/MainLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar/Navbar'; // Sesuaikan path jika berbeda
import Footer from '../components/common/Footer/Footer'; // Asumsikan Anda punya komponen Footer

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow"> {/* Gunakan flex-grow agar main content mengambil sisa ruang */}
        <Outlet /> {/* Ini akan merender komponen Route anak */}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;