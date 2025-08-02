// src/components/common/GlobalLoader/GlobalLoader.jsx
import React, { useState, useEffect } from 'react';
import { useLoading } from '../../../contexts/LoadingContext'; // Sesuaikan path

const GlobalLoader = () => {
  const { isLoading, loadingMessage } = useLoading();
  const [isVisible, setIsVisible] = useState(false); // State untuk mengontrol visibilitas komponen
  const [shouldRender, setShouldRender] = useState(false); // State untuk mengontrol apakah komponen harus dirender di DOM

  // Effect untuk mengelola state visibilitas dan render
  useEffect(() => {
    if (isLoading) {
      setShouldRender(true); // Mulai merender komponen di DOM
      setIsVisible(true);   // Setel untuk visible (fadeIn)
    } else {
      // Jika loading selesai, mulai fade-out
      setIsVisible(false);
      // Atur timeout untuk menghapus komponen dari DOM setelah animasi fade-out selesai
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300); // Sesuaikan durasi ini dengan durasi transisi fade-out Anda (misal: 300ms)

      return () => clearTimeout(timer); // Cleanup timer jika komponen di-unmount atau isLoading berubah lagi
    }
  }, [isLoading]);

  if (!shouldRender) return null; // Jangan render apa-apa jika tidak seharusnya ada di DOM

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gray-50 backdrop-blur-sm transition-opacity duration-300 ease-out
        ${isVisible ? 'opacity-100 bg-opacity-50' : 'opacity-0 bg-opacity-0 pointer-events-none'}
      `}
    >
      <div className="flex flex-col items-center animate-fade-in"> {/* ubah bg-gray-50 menjadi bg-white, tambah padding, shadow */}
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4 animate-spin-slow"></div> {/* Tambah animate-spin-slow */}
        <p className="text-gray-700 text-lg font-semibold">{loadingMessage}</p>
      </div>
    </div>
  );
};

export default GlobalLoader;