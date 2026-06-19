import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [nama, setNama] = useState('');
  
  const handleLogin = (e) => {
    e.preventDefault();
    if (nama.trim()) {
      login(nama);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="w-full max-w-[400px] px-md">
        {/*  Brand / Header  */}
        <div className="text-center mb-xl">
          <h1 className="font-headline-lg text-headline-lg text-primary-container mb-xs">KampusKonek</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Platform Komunitas Akademik</p>
        </div>
        {/*  Login Card  */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg card-shadow">
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-md">Masuk</h2>
          <form onSubmit={handleLogin} className="space-y-md">
            {/*  Nama Input  */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-base" htmlFor="nama">Nama</label>
              <div className="relative flex items-center border border-outline-variant bg-surface-container-lowest rounded h-[48px] px-sm transition-colors duration-200 input-focus">
                <span aria-hidden="true" className="material-symbols-outlined text-outline mr-sm" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
                <input value={nama} onChange={(e) => setNama(e.target.value)} className="w-full bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder-outline" id="nama" name="nama" placeholder="Masukkan nama Anda" required type="text"/>
              </div>
            </div>
            {/*  Kata Sandi Input  */}
            <div>
              <div className="flex justify-between items-center mb-base">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">Kata Sandi</label>
                <Link className="font-label-sm text-label-sm text-primary-container hover:text-primary transition-colors" to="#">Lupa sandi?</Link>
              </div>
              <div className="relative flex items-center border border-outline-variant bg-surface-container-lowest rounded h-[48px] px-sm transition-colors duration-200 input-focus">
                <span aria-hidden="true" className="material-symbols-outlined text-outline mr-sm" style={{ fontVariationSettings: "'FILL' 0" }}>lock</span>
                <input className="w-full bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder-outline" id="password" name="password" placeholder="Masukkan kata sandi" required type="password"/>
                <button aria-label="Tampilkan kata sandi" className="ml-sm text-outline hover:text-on-surface-variant focus:outline-none" type="button">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>visibility_off</span>
                </button>
              </div>
            </div>
            {/*  Remember Me  */}
            <div className="flex items-center">
              <input className="h-4 w-4 rounded border-outline-variant text-primary-container focus:ring-primary-container bg-surface-container-lowest" id="remember-me" name="remember-me" type="checkbox"/>
              <label className="ml-sm block font-body-sm text-body-sm text-on-surface-variant" htmlFor="remember-me">
                  Ingat saya
              </label>
            </div>
            {/*  Submit Button  */}
            <button className="w-full h-[48px] bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md rounded transition-colors duration-200 flex justify-center items-center mt-lg uppercase tracking-wider shadow-sm hover:shadow-md" type="submit">
                Masuk
            </button>
          </form>
        </div>
        {/*  Sign Up Link  */}
        <div className="text-center mt-xl">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
              Belum punya akun? <Link className="text-primary-container font-label-md text-label-md hover:underline" to="#">Daftar</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
