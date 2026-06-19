import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export default function DetailAcara() {
  const { id } = useParams();
  const { events, favorites, toggleFavorite } = useData();
  const { user } = useAuth();
  
  const event = events.find(e => e.id === id);

  if (!event) {
    return <div className="p-xl text-center">Acara tidak ditemukan.</div>;
  }

  const isFavorite = favorites.includes(event.id);

  return (
    <>
      <main className="flex-grow pt-[104px] pb-xl px-md md:px-lg max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/*  Breadcrumbs  */}
        <div className="col-span-full mb-md flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
          <Link className="hover:text-primary transition-colors" to="/">Beranda</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-on-surface">{event.title}</span>
        </div>
        {/*  Left Column: Event Details  */}
        <div className="col-span-1 md:col-span-8 flex flex-col gap-lg">
          {/*  Header Image  */}
          <div className="w-full h-64 md:h-96 rounded-DEFAULT border border-outline-variant overflow-hidden relative">
            <img className="w-full h-full object-cover" alt={event.title} src={event.image}/>
            <div className="absolute top-4 left-4 bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-bold px-3 py-1 rounded-DEFAULT uppercase">
                {event.category}
            </div>
            {user && (
              <button 
                onClick={() => toggleFavorite(event.id)}
                className="absolute top-4 right-4 bg-surface-container-lowest bg-opacity-80 p-2 rounded-full shadow-sm hover:bg-opacity-100 transition-all flex items-center justify-center">
                <span className={`material-symbols-outlined ${isFavorite ? 'text-primary' : 'text-outline'}`} style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
              </button>
            )}
          </div>
          {/*  Title & Quick Info  */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),_0px_2px_4px_-1px_rgba(0,0,0,0.03)] flex flex-col gap-md">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">{event.title}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md border-y border-outline-variant py-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-low flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="calendar_month">calendar_month</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Tanggal</p>
                  <p className="font-label-md text-label-md text-on-surface">{event.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-low flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="schedule">schedule</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Waktu</p>
                  <p className="font-label-md text-label-md text-on-surface">{event.time} WIB</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-low flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Lokasi</p>
                  <p className="font-label-md text-label-md text-on-surface">{event.location}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface-variant flex items-center justify-center text-on-surface-variant font-bold">
                  {event.organizer ? event.organizer[0] : '?'}
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">Oleh {event.organizer}</p>
                </div>
              </div>
              <Link to={`/konfirmasi/${event.id}`} className="flex items-center justify-center w-full md:w-auto bg-primary-container text-on-primary font-label-md text-label-md uppercase px-xl h-[48px] rounded-DEFAULT hover:shadow-lg transition-all">Pesan Tiket</Link>
            </div>
          </div>
          {/*  Description  */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),_0px_2px_4px_-1px_rgba(0,0,0,0.03)] flex flex-col gap-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Tentang Acara</h2>
            <div className="font-body-md text-body-md text-on-surface-variant space-y-4 whitespace-pre-wrap">
              {event.description}
            </div>
          </div>
        </div>
        {/*  Right Column: Sticky Q&A (Kept Static for MVP)  */}
        <div className="col-span-1 md:col-span-4 relative">
          <div className="sticky top-[104px] bg-surface-container-lowest border border-outline-variant rounded-DEFAULT flex flex-col h-[600px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),_0px_2px_4px_-1px_rgba(0,0,0,0.03)]">
            <div className="p-md border-b border-outline-variant flex items-center justify-between bg-surface-container-low rounded-t-DEFAULT">
              <h3 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" data-icon="forum">forum</span>
                Tanya Jawab
              </h3>
            </div>
            <div className="flex-grow overflow-y-auto p-md space-y-md flex flex-col">
              <div className="text-center text-on-surface-variant mt-xl text-sm">
                Belum ada pertanyaan. Jadilah yang pertama bertanya!
              </div>
            </div>
            <div className="p-md border-t border-outline-variant bg-surface-container-lowest rounded-b-DEFAULT">
              <div className="flex gap-2">
                <input className="w-full bg-surface-container-low border border-outline-variant rounded-DEFAULT px-3 py-2 text-body-sm font-body-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Tanya sesuatu..." type="text"/>
                <button className="bg-primary text-on-primary w-10 h-10 rounded-DEFAULT flex items-center justify-center flex-shrink-0 hover:opacity-80 transition-opacity">
                  <span className="material-symbols-outlined text-[20px]" data-icon="send">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
