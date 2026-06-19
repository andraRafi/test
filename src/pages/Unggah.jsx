import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function Unggah() {
  const { addEvent, addUmkm } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('acara');

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    price: '',
    owner: '',
    location: '',
    category: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;
    
    if (activeTab === 'acara') {
      addEvent({
        title: formData.title,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        category: formData.category,
        description: formData.description,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHyCGUYuWt1jupd9g8f7L2El-vFvARoDVNQ0Bkn3ahR0rC8M8Kg0JEMHUlOT7H28sMloUG-uLysZUG1HeS42olS0R0jqCli9woEuhCE8J-3nfegfNVdwNTIPO-k3EADxfaO0-VNeSTUAux4cfON8NBQGo13Fo1uY_lwkxdrdFh5CRdu7jmxykknS85sbJAycYHElWh6FQFCtzISo_HRm6qW5W3S2fNqgcwB69GxBk0Yks0vTD3hnYUNKa73P3jE7mn7qq6cyyZGK4',
        organizer: 'Mahasiswa KampusKonek',
        type: 'acara'
      });
    } else {
      addUmkm({
        title: formData.title,
        price: formData.price,
        owner: formData.owner,
        location: formData.location,
        category: formData.category,
        description: formData.description,
        image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600&h=400',
        type: 'umkm'
      });
    }
    
    navigate('/');
  };

  return (
    <>
      <main className="flex-grow pt-[104px] pb-xl px-md md:px-lg max-w-container-max mx-auto w-full flex justify-center items-start">
        {/*  Form Card  */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg md:p-xl w-full max-w-2xl shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),_0px_2px_4px_-1px_rgba(0,0,0,0.03)]">
          <h1 className="font-headline-lg text-headline-lg mb-sm text-on-surface">Unggah Informasi</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-xl">Bagikan acara kampus atau informasi UMKM mahasiswa.</p>
          {/*  Toggle  */}
          <div className="flex border border-outline-variant rounded mb-xl overflow-hidden">
            <button 
              onClick={() => setActiveTab('acara')}
              type="button"
              className={`flex-1 py-3 text-center font-label-md text-label-md font-bold transition-colors ${activeTab === 'acara' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'}`}>
              Acara
            </button>
            <button 
              onClick={() => setActiveTab('umkm')}
              type="button"
              className={`flex-1 py-3 text-center font-label-md text-label-md transition-colors border-l border-outline-variant ${activeTab === 'umkm' ? 'bg-primary-container text-on-primary-container font-bold' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'}`}>
              UMKM
            </button>
          </div>
          {/*  Form  */}
          <form onSubmit={handleSubmit} className="space-y-lg">
            {activeTab === 'acara' ? (
              <>
                {/*  Nama Acara  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventName">Nama Acara</label>
                  <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="eventName" placeholder="Masukkan nama acara" type="text"/>
                </div>
                {/*  Tanggal & Waktu  */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventDate">Tanggal</label>
                    <input required name="date" value={formData.date} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2 text-on-surface-variant" id="eventDate" type="date"/>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventTime">Waktu</label>
                    <input required name="time" value={formData.time} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2 text-on-surface-variant" id="eventTime" type="time"/>
                  </div>
                </div>
                {/*  Lokasi  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventLocation">Lokasi</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-sm top-1/2 transform -translate-y-1/2 text-outline" data-icon="location_on">location_on</span>
                    <input required name="location" value={formData.location} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded py-sm pr-sm pl-xl font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="eventLocation" placeholder="Gedung, Ruangan, atau Link Online" type="text"/>
                  </div>
                </div>
                {/*  Kategori  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventCategory">Kategori</label>
                  <select required name="category" value={formData.category} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2 text-on-surface-variant appearance-none" id="eventCategory">
                    <option value="">Pilih Kategori</option>
                    <option value="Seminar">Seminar / Webinar</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Lomba">Lomba</option>
                    <option value="Hiburan">Hiburan / Seni</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                {/*  Nama UMKM  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="umkmTitle">Nama Produk / Jasa</label>
                  <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="umkmTitle" placeholder="Cth: Kopi Susu Senja" type="text"/>
                </div>
                {/*  Harga & Pemilik  */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="umkmPrice">Harga</label>
                    <input required name="price" value={formData.price} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="umkmPrice" placeholder="Cth: Rp 15.000" type="text"/>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="umkmOwner">Pemilik (Nama & Jurusan)</label>
                    <input required name="owner" value={formData.owner} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="umkmOwner" placeholder="Cth: Budi (DKV 2021)" type="text"/>
                  </div>
                </div>
                {/*  Lokasi / Area Layanan  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="umkmLocation">Lokasi Penjualan</label>
                  <input required name="location" value={formData.location} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2" id="umkmLocation" placeholder="Cth: Kantin Teknik / Online" type="text"/>
                </div>
                {/*  Kategori UMKM  */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="umkmCategory">Kategori</label>
                  <select required name="category" value={formData.category} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2 text-on-surface-variant appearance-none" id="umkmCategory">
                    <option value="">Pilih Kategori</option>
                    <option value="Makanan">Makanan</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Jasa">Jasa</option>
                    <option value="Barang">Barang</option>
                  </select>
                </div>
              </>
            )}
            {/*  Deskripsi Bersama  */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="eventDesc">Deskripsi</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-body-md text-body-md focus:outline-none focus:border-primary-container focus:border-2 resize-none" id="eventDesc" placeholder={activeTab === 'acara' ? "Tuliskan detail acara..." : "Tuliskan deskripsi produk/jasa Anda..."} rows="4"></textarea>
            </div>
            {/*  Upload Poster  */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-xs">Upload Poster / Foto Produk</label>
              <div className="border-2 border-dashed border-outline-variant rounded bg-surface-container-low p-xl text-center cursor-pointer hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined text-4xl text-outline mb-sm" data-icon="cloud_upload">cloud_upload</span>
                <p className="font-label-md text-label-md text-primary font-bold mb-1">Klik untuk unggah</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">atau seret dan lepas file di sini (JPG, PNG max 5MB)</p>
              </div>
            </div>
            {/*  Submit Button  */}
            <div className="pt-md">
              <button type="submit" className="w-full bg-primary-container text-on-primary-container font-label-md text-label-md uppercase h-[48px] px-lg rounded hover:opacity-90 transition-opacity font-bold tracking-wide flex justify-center items-center">
                Unggah {activeTab === 'acara' ? 'Acara' : 'UMKM'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
