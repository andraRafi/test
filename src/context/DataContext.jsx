import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const initialEvents = [
  {
    id: '1',
    title: 'Teknologi Masa Depan: AI di Dunia Pendidikan',
    date: '2024-10-24',
    time: '09:00',
    location: 'Auditorium Utama Fakultas Teknik',
    category: 'Seminar',
    description: 'Persiapkan diri Anda untuk menghadapi dunia kerja yang dinamis! Talkshow Karir ini menghadirkan para profesional berpengalaman dari berbagai industri terkemuka.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHyCGUYuWt1jupd9g8f7L2El-vFvARoDVNQ0Bkn3ahR0rC8M8Kg0JEMHUlOT7H28sMloUG-uLysZUG1HeS42olS0R0jqCli9woEuhCE8J-3nfegfNVdwNTIPO-k3EADxfaO0-VNeSTUAux4cfON8NBQGo13Fo1uY_lwkxdrdFh5CRdu7jmxykknS85sbJAycYHElWh6FQFCtzISo_HRm6qW5W3S2fNqgcwB69GxBk0Yks0vTD3hnYUNKa73P3jE7mn7qq6cyyZGK4',
    organizer: 'BEM Fakultas Teknik',
    type: 'acara'
  },
  {
    id: '2',
    title: 'Pelatihan Dasar Mikrokontroler untuk Mahasiswa',
    date: '2024-10-26',
    time: '13:00',
    location: 'Laboratorium Sistem Tertanam',
    category: 'Workshop',
    description: 'Pelajari dasar-dasar mikrokontroler dan bangun proyek IoT pertama Anda. Cocok untuk pemula.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnQXRz-5N5UgkniO43zcDeNXvs-1Y7a_8478S2CAYObPc0d2_Km2xhM3pmjDPfah9IP1bkZrblTADZch85W7Wijxt0578HDE2j-es1JxJFn7dBGj5QOJWTUZFPCk6ZLrIEBLIPDRadW-HvzsHQnUscJy4tpsa2iDifmnTg2vaKRbzTPdXuWOW5dmXbblO9cXw8p_UIR2vaNhhDPh6dHuN94o0tfL65jpLBvTFk6W1pFbGOQkkiFcJFaCW7tmB6LfB5DyufI8MThmQ',
    organizer: 'Himpunan Mahasiswa Elektro',
    type: 'acara'
  }
];

const initialUmkms = [
  {
    id: 'u1',
    title: 'Kopi Susu Gula Aren "Senja"',
    price: 'Rp 15.000',
    owner: 'Rina (Manajemen 2021)',
    location: 'Kantin Fakultas Ekonomi',
    description: 'Kopi susu gula aren 100% arabica, diracik khusus buat nemenin kamu nugas sampai malam. Beli 2 gratis 1 setiap hari Jumat!',
    category: 'Makanan',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'u2',
    title: 'Jasa Desain Grafis & PPT Sidang',
    price: 'Mulai Rp 50.000',
    owner: 'Budi (DKV 2020)',
    location: 'Remote / Online',
    description: 'Pusing bikin PPT untuk sidang atau tugas besar? Saya siap bantu desain slide presentasi yang elegan dan profesional.',
    category: 'Jasa',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

export const DataProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [umkms, setUmkms] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedEvents = localStorage.getItem('kampuskonek_events');
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      setEvents(initialEvents);
      localStorage.setItem('kampuskonek_events', JSON.stringify(initialEvents));
    }

    const savedUmkms = localStorage.getItem('kampuskonek_umkms');
    if (savedUmkms) {
      setUmkms(JSON.parse(savedUmkms));
    } else {
      setUmkms(initialUmkms);
      localStorage.setItem('kampuskonek_umkms', JSON.stringify(initialUmkms));
    }

    const savedFavs = localStorage.getItem('kampuskonek_favorites');
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  const addEvent = (newEvent) => {
    const updated = [{ id: Date.now().toString(), ...newEvent }, ...events];
    setEvents(updated);
    localStorage.setItem('kampuskonek_events', JSON.stringify(updated));
  };

  const addUmkm = (newUmkm) => {
    const updated = [{ id: 'u' + Date.now().toString(), ...newUmkm }, ...umkms];
    setUmkms(updated);
    localStorage.setItem('kampuskonek_umkms', JSON.stringify(updated));
  };

  const toggleFavorite = (eventId) => {
    let updated;
    if (favorites.includes(eventId)) {
      updated = favorites.filter(id => id !== eventId);
    } else {
      updated = [...favorites, eventId];
    }
    setFavorites(updated);
    localStorage.setItem('kampuskonek_favorites', JSON.stringify(updated));
  };

  return (
    <DataContext.Provider value={{ events, umkms, favorites, addEvent, addUmkm, toggleFavorite }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
