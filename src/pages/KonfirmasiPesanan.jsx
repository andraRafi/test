import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function KonfirmasiPesanan() {
  const { id } = useParams();
  const { events } = useData();

  const event = events.find(e => e.id === id);

  if (!event) {
    return <div className="p-xl text-center">Acara tidak ditemukan.</div>;
  }

  return (
    <>
      <main className="flex-grow pt-[104px] pb-xl px-md md:px-lg max-w-[800px] mx-auto w-full">
        <div className="mb-lg">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-xs">Konfirmasi Pesanan</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Tinjau kembali detail pesanan Anda sebelum melanjutkan.</p>
        </div>
        {/*  Order Summary Card  */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md md:p-lg mb-lg shadow-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-md pb-xs border-b border-outline-variant">Ringkasan Pesanan</h2>
          <div className="flex flex-col md:flex-row gap-md items-start">
            <img className="w-full md:w-[120px] h-[120px] object-cover rounded-lg border border-outline-variant shrink-0" alt={event.title} src={event.image}/>
            <div className="flex-grow flex flex-col justify-between h-full">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{event.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">{event.organizer || 'KampusKonek'}</p>
              </div>
              <div className="mt-md md:mt-0 flex justify-between items-center w-full">
                <span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-2 py-1 rounded">Tiket Masuk</span>
                <span className="font-headline-md text-headline-md text-primary">Gratis</span>
              </div>
            </div>
          </div>
        </div>
        {/*  Order Form Fields  */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md md:p-lg mb-lg shadow-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-md pb-xs border-b border-outline-variant">Detail Pemesan</h2>
          <div className="space-y-md">
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="jumlah-peserta">Jumlah Peserta</label>
              <div className="flex items-center border border-outline-variant rounded bg-surface-container-lowest focus-within:border-primary-container focus-within:border-[2px] overflow-hidden w-32">
                <button className="px-3 py-2 text-on-surface-variant hover:bg-surface-container-low transition-colors" onClick={() => document.getElementById('jumlah-peserta').stepDown()} type="button">
                  <span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
                </button>
                <input className="w-full text-center border-none focus:ring-0 font-body-md text-body-md bg-transparent p-2" id="jumlah-peserta" max="5" min="1" type="number" defaultValue="1"/>
                <button className="px-3 py-2 text-on-surface-variant hover:bg-surface-container-low transition-colors" onClick={() => document.getElementById('jumlah-peserta').stepUp()} type="button">
                  <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-xs pt-sm">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="nama-lengkap">Nama Lengkap</label>
              <input className="border border-outline-variant rounded bg-surface-container-lowest p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-[2px]" id="nama-lengkap" placeholder="Masukkan nama lengkap Anda" type="text"/>
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="nim">Nomor Induk Mahasiswa (Opsional)</label>
              <input className="border border-outline-variant rounded bg-surface-container-lowest p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-[2px]" id="nim" placeholder="Masukkan NIM Anda" type="text"/>
            </div>
          </div>
        </div>
        {/*  Order Total & Info  */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md md:p-lg mb-lg shadow-sm">
          <div className="flex justify-between items-center mb-md">
            <span className="font-headline-sm text-headline-sm text-on-surface">Subtotal</span>
            <span className="font-headline-md text-headline-md text-primary">Gratis</span>
          </div>
          <div className="bg-tertiary-fixed-dim/20 border border-tertiary-fixed-dim rounded-lg p-sm flex gap-sm items-start">
            <span className="material-symbols-outlined text-tertiary mt-xs" data-icon="info">info</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Pembayaran dan konfirmasi pesanan dilakukan langsung melalui WhatsApp dengan penjual/panitia.</p>
          </div>
        </div>
        {/*  CTA  */}
        <div className="mt-xl">
          <Link to="/" className="w-full bg-[#2196F3] text-white h-[48px] px-[24px] py-[12px] rounded-lg font-label-md text-label-md uppercase tracking-wider font-semibold hover:bg-[#1E88E5] transition-colors shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),_0px_2px_4px_-1px_rgba(0,0,0,0.03)] hover:shadow-md flex items-center justify-center gap-sm">
            <span className="material-symbols-outlined" data-icon="chat">chat</span>
            Pesan via WhatsApp
          </Link>
        </div>
      </main>
    </>
  );
}
