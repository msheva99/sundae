'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function PromoKuchKuch() {
  const [status, setStatus] = useState<'loading' | 'success' | 'already' | 'soldout'>('loading');

  useEffect(() => {
    const checkPromo = async () => {
      try {
        const res = await fetch('/api/promo');
        const data = await res.json();
        
        if (data.success) {
          setStatus('success');
        } else if (data.already) {
          setStatus('already');
        } else {
          setStatus('soldout');
        }
      } catch (e) {
        setStatus('soldout');
      }
    };
    checkPromo();
  }, []);

  const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center p-4 font-sans text-[#1a1a1a] overflow-hidden">
      <div className="fixed inset-0 -z-10 w-full h-full">
        <Image 
          src="/images/tampilan_diskon.png" 
          alt="Background" 
          fill 
          priority 
          className="object-cover object-center" 
        />
        {/* Overlay pink tipis agar menyatu dengan kartu */}
        <div className="absolute inset-0 bg-pink-900/10"></div>
      </div>
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>
    </div>
  );

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-pink-500 font-bold text-sm">
        Memuat Penawaran Manis...
      </div>
    );
  }

  if (status === 'success' || status === 'already') {
    return (
      <BackgroundWrapper>
        {/* Shadow diubah menjadi nuansa pink soft */}
        <div className="w-full max-w-[320px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(244,114,182,0.3)] text-center p-6 animate-in fade-in zoom-in duration-500 border border-pink-50">
          
          {/* Logo */}
          <div className="relative w-24 h-12 mx-auto -mt-2 mb-0">
            <Image 
              src="/images/logo.png" 
              alt="Kuch-Kuch Hotahu" 
              fill 
              className="object-contain" 
            />
          </div>

          <div className="space-y-0.5">
            {/* YEAY diubah ke Pink Cerah */}
            <h2 className="text-3xl font-black text-pink-500 tracking-tighter uppercase leading-none">
              YEAY!
            </h2>
            <p className="text-[12px] font-bold text-gray-700 uppercase">
              Kabar manis buat kamu!
            </p>
          </div>

          <div className="my-4">
            <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Kamu berhak mendapatkan</p>
            {/* Nama Produk dengan warna Pink Strawberry */}
            <h1 className="text-3xl font-black text-[#FF4D8D] leading-tight tracking-tighter uppercase">
              FREE 1 VANILLA CONE
            </h1>
            <div className="bg-pink-50 py-1 px-3 rounded-full inline-block mt-1 border border-pink-100">
              <p className="text-[10px] font-extrabold text-pink-700 uppercase">
                dengan pembelian 1 Sundae Matcha
              </p>
            </div>
          </div>

          {/* Lokasi Outlet dengan Border Pink Soft */}
          <div className="mb-3">
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-pink-100 bg-white rounded-2xl px-3 py-2 w-full shadow-sm hover:border-pink-300 transition-all text-left"
            >
              <span className="text-xl">📍</span>
              <div>
                <p className="text-[11px] font-black text-gray-800 leading-none">Tap lokasi untuk menemukan</p>
                <p className="text-[9px] text-gray-500 font-medium">outlet terdekat kami</p>
              </div>
            </a>
          </div>

          {/* Banner Kuota: Tetap Kuning agar mencolok, tapi teks dibuat Pink Tua */}
          <div className="bg-yellow-300 rounded-2xl py-2.5 mb-3 text-pink-900 shadow-inner border border-yellow-400">
             <p className="text-[10px] font-black uppercase tracking-tight">
               SELAMA KUOTA MASIH TERSEDIA
            </p>
          </div>

          {/* Tombol Kasir: Gradasi Pink Strawberry */}
          <div className="bg-gradient-to-r from-[#FF4D8D] to-[#F472B6] rounded-xl p-3 text-white shadow-lg shadow-pink-200">
            <p className="font-black text-[11px] leading-tight uppercase">
              Perlihatkan halaman ini ke kasir<br/>dan nikmati es krim gratisnya sekarang
            </p>
            <div className="mt-2 flex items-center justify-center gap-1.5 border-t border-white/20 pt-1.5 text-[9px] font-black animate-pulse">
              📸 SIMPAN ATAU SCREENSHOT SEBELUM DITUTUP
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-[8px] text-gray-400 font-medium leading-none">
              *Promo terbatas & dapat berakhir sewaktu-waktu
            </p>
            {/* Status Klaim: Pink Soft */}
            {status === 'already' && (
               <div className="mt-2 inline-block px-3 py-0.5 bg-pink-50 text-pink-600 text-[10px] font-black rounded-full border border-pink-100 animate-bounce">
                 ✓ PROMO TELAH DIKLAIM
               </div>
            )}
          </div>
        </div>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper>
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl max-w-[280px] w-full text-center border-4 border-pink-50">
        <h1 className="text-xl font-black text-pink-300 uppercase">YAH, PROMO HABIS!</h1>
        <p className="text-gray-500 text-[10px] mt-2 leading-relaxed">
          Jangan sedih! Pantau terus promo manis lainnya dari kami selanjutnya.
        </p>
      </div>
    </BackgroundWrapper>
  );
}