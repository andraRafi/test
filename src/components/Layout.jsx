import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-surface-container-lowest border-b border-outline-variant fixed top-0 left-0 w-full z-50 h-[72px] flex items-center px-lg">
        <div className="w-full max-w-container-max mx-auto flex items-center justify-between">
          {/* Left Side: Logo & Main Navigation */}
          <div className="flex items-center gap-xl">
            <Link className="font-headline-md text-headline-md font-bold text-primary" to="/">KampusKonek</Link>
            <div className="hidden md:flex items-center gap-md">
              <Link className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors px-xs py-base rounded" to="/">Beranda</Link>
              {user && (
                <Link className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors px-xs py-base rounded" to="/favorit">Favorit</Link>
              )}
            </div>
          </div>
          
          {/* Right Side: Search & User Controls */}
          <div className="flex items-center gap-lg">
            <div className="hidden md:flex relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
              <input className="pl-10 pr-4 py-2 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-body-sm w-64 transition-all" placeholder="Cari acara..." type="text"/>
            </div>
            
            <div className="flex items-center gap-md border-l border-outline-variant pl-md ml-xs">
              {user ? (
                <>
                  <div className="hidden md:flex flex-col items-end">
                    <span className="font-label-sm text-label-sm text-on-surface">Halo, {user.nama}</span>
                    <button onClick={handleLogout} className="font-label-sm text-label-sm text-error hover:underline transition-all">Keluar</button>
                  </div>
                  <Link className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-lg h-10 uppercase tracking-wide hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-sm" to="/unggah">
                    <span className="material-symbols-outlined text-[18px]">upload</span>
                    Unggah
                  </Link>
                </>
              ) : (
                <Link className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-lg h-10 uppercase tracking-wide hover:bg-primary/90 transition-colors flex items-center shadow-sm" to="/login">
                  Masuk
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
      
      <footer className="bg-surface-container w-full py-xl px-lg mt-auto flex flex-col md:flex-row justify-between items-start border-t border-outline-variant">
        <div className="max-w-container-max mx-auto w-full flex flex-col md:flex-row justify-between items-start gap-xl">
          <div>
            <div className="font-headline-sm text-headline-sm font-bold text-on-surface mb-xs">KampusKonek</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">© 2024 KampusKonek. Platform Komunitas Akademik.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-lg md:gap-xl">
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Tentang Kami</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Pusat Bantuan</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Kontak Universitas</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Kebijakan Privasi</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
