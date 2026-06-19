import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function Favorit() {
  const { events, favorites } = useData();

  const favoriteEvents = events.filter(event => favorites.includes(event.id));

  return (
    <>
      <main className="flex-grow pt-[104px] pb-xl px-md md:px-lg max-w-container-max mx-auto w-full">
        <div className="flex items-center justify-between mb-lg">
          <h1 className="font-headline-lg text-headline-lg text-on-surface hidden md:block">Favorit Anda</h1>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface md:hidden">Favorit Anda</h1>
        </div>

        {favoriteEvents.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-xl flex flex-col items-center justify-center min-h-[400px] text-center card-shadow">
            <div className="w-48 h-48 mb-xl rounded-full bg-surface-container flex items-center justify-center overflow-hidden">
              <img className="w-32 h-32 object-contain opacity-80" alt="Empty favorites" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt5zsRMpiw6oZLuafsunwNaeXkl4R5hrY3oVFZ_mkE3WGC1MIA6YOwHQZodD2pwOTSat0FJVm-wS39A20zh3qvEVlSV8SgzRUQc5H3fv729hSDB139y267YK6CD-xFaT_kDrRJcgb7rNA2PAqIePMuu7JT0Eqj6bXcq42a_Pq1WJCj9-2OviwUQ5AfBa3DfaYsBMDUNJca-qzX_tIUtjHIkWWzmooglRUgDlcAuEFYWKV1iNN4IXrttmXdqskG1Dsr2Ke2HML5d3k"/>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">Belum ada favorit</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mb-xl">Telusuri acara atau UMKM menarik dan tambahkan ke favorit untuk mengaksesnya dengan mudah di sini.</p>
            <Link to="/" className="inline-flex items-center justify-center bg-transparent border border-primary text-primary font-label-md text-label-md px-6 rounded-DEFAULT hover:bg-primary/5 transition-colors uppercase h-12">Jelajahi Beranda</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {favoriteEvents.map((event) => (
              <Link key={event.id} to={`/detail/${event.id}`} className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col group hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-1px_rgba(0,0,0,0.03)] transition-shadow">
                <div className="h-48 relative overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={event.title} src={event.image}/>
                  <div className="absolute top-sm right-sm bg-secondary-container bg-opacity-90 backdrop-blur-sm text-on-secondary-container px-sm py-xs rounded font-label-sm text-label-sm font-bold uppercase tracking-wider">
                    {event.category}
                  </div>
                </div>
                <div className="p-md flex flex-col flex-grow">
                  <div className="flex items-center gap-xs text-primary mb-xs">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                    <span className="font-label-sm text-label-sm">{event.date} • {event.time} WIB</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-base line-clamp-2">{event.title}</h3>
                  <div className="mt-auto flex items-center gap-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span className="font-body-sm text-body-sm truncate">{event.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
