import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function Beranda() {
  const { events, umkms } = useData();
  const [activeTab, setActiveTab] = useState('acara');

  return (
    <>
      <main className='flex-grow pt-[88px] pb-xl px-md md:px-gutter max-w-container-max mx-auto w-full'>
        {/*  Controls Header  */}
        <div className='mb-xl flex flex-col gap-md'>
          {/*  Segmented Toggle  */}
          <div className='flex bg-surface-container rounded-lg p-xs w-fit'>
            <button 
              onClick={() => setActiveTab('acara')}
              className={`px-xl py-sm rounded-DEFAULT font-label-md text-label-md border ${activeTab === 'acara' ? 'bg-surface-container-lowest shadow-sm text-primary border-outline-variant' : 'text-on-surface-variant hover:text-on-surface border-transparent transition-colors'}`}>
              Acara
            </button>
            <button 
              onClick={() => setActiveTab('umkm')}
              className={`px-xl py-sm rounded-DEFAULT font-label-md text-label-md border ${activeTab === 'umkm' ? 'bg-surface-container-lowest shadow-sm text-primary border-outline-variant' : 'text-on-surface-variant hover:text-on-surface border-transparent transition-colors'}`}>
              UMKM
            </button>
          </div>
          {/*  Filters (only show for acara)  */}
          {activeTab === 'acara' && (
            <div className='flex flex-col gap-base'>
              {/*  Time Filter  */}
              <div className='flex gap-sm overflow-x-auto pb-xs scrollbar-hide'>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-primary-container bg-primary-fixed text-on-primary-container font-label-md text-label-md'>Semua Acara</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Hari Ini</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Minggu Ini</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Acara Mendatang</button>
              </div>
              {/*  Category Filter  */}
              <div className='flex gap-sm overflow-x-auto pb-xs scrollbar-hide'>
                <button className='whitespace-nowrap px-md py-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-sm text-label-sm transition-colors'>Seminar</button>
                <button className='whitespace-nowrap px-md py-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-sm text-label-sm transition-colors'>Workshop</button>
                <button className='whitespace-nowrap px-md py-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-sm text-label-sm transition-colors'>Lomba</button>
                <button className='whitespace-nowrap px-md py-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-sm text-label-sm transition-colors'>Hiburan</button>
              </div>
            </div>
          )}
          {/*  Filters (only show for umkm)  */}
          {activeTab === 'umkm' && (
            <div className='flex flex-col gap-base'>
              <div className='flex gap-sm overflow-x-auto pb-xs scrollbar-hide'>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-primary-container bg-primary-fixed text-on-primary-container font-label-md text-label-md'>Semua Kategori</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Makanan</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Minuman</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Jasa</button>
                <button className='whitespace-nowrap px-md py-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors'>Barang</button>
              </div>
            </div>
          )}
        </div>
        
        {/*  Feed Grid  */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter'>
          {activeTab === 'acara' && events.map((event) => (
            <Link
              key={event.id}
              to={`/detail/${event.id}`}
              className='bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col group hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-1px_rgba(0,0,0,0.03)] transition-shadow'
            >
              <div className='h-48 relative overflow-hidden'>
                <img
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  alt={event.title}
                  src={event.image}
                />
                <div className='absolute top-sm right-sm bg-secondary-container bg-opacity-90 backdrop-blur-sm text-on-secondary-container px-sm py-xs rounded font-label-sm text-label-sm font-bold uppercase tracking-wider'>
                  {event.category}
                </div>
              </div>
              <div className='p-md flex flex-col flex-grow'>
                <div className='flex items-center gap-xs text-primary mb-xs'>
                  <span
                    className='material-symbols-outlined text-sm'
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    calendar_today
                  </span>
                  <span className='font-label-sm text-label-sm'>
                    {event.date} • {event.time} WIB
                  </span>
                </div>
                <h3 className='font-headline-sm text-headline-sm text-on-surface mb-base line-clamp-2'>
                  {event.title}
                </h3>
                <div className='mt-auto flex items-center gap-sm text-on-surface-variant'>
                  <span className='material-symbols-outlined text-sm'>
                    location_on
                  </span>
                  <span className='font-body-sm text-body-sm truncate'>
                    {event.location}
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {activeTab === 'umkm' && umkms.map((umkm) => (
            <div
              key={umkm.id}
              className='bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col group hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_2px_4px_-1px_rgba(0,0,0,0.03)] transition-shadow'
            >
              <div className='h-48 relative overflow-hidden'>
                <img
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  alt={umkm.title}
                  src={umkm.image}
                />
                <div className='absolute top-sm right-sm bg-tertiary-container bg-opacity-90 backdrop-blur-sm text-on-tertiary-container px-sm py-xs rounded font-label-sm text-label-sm font-bold uppercase tracking-wider'>
                  {umkm.category}
                </div>
              </div>
              <div className='p-md flex flex-col flex-grow'>
                <div className='flex items-center justify-between mb-xs'>
                  <h3 className='font-headline-sm text-headline-sm text-on-surface line-clamp-1'>
                    {umkm.title}
                  </h3>
                </div>
                <p className='font-headline-sm text-headline-sm text-primary mb-2'>{umkm.price}</p>
                <p className='font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mb-4'>{umkm.description}</p>
                
                <div className='mt-auto flex flex-col gap-2 pt-3 border-t border-outline-variant'>
                  <div className='flex items-center gap-sm text-on-surface-variant'>
                    <span className='material-symbols-outlined text-[16px]'>storefront</span>
                    <span className='font-label-sm text-label-sm truncate'>{umkm.owner}</span>
                  </div>
                  <div className='flex items-center gap-sm text-on-surface-variant'>
                    <span className='material-symbols-outlined text-[16px]'>location_on</span>
                    <span className='font-label-sm text-label-sm truncate'>{umkm.location}</span>
                  </div>
                </div>
                
                <a href={`https://wa.me/6280000000000?text=Halo%20saya%20tertarik%20dengan%20${encodeURIComponent(umkm.title)}`} target="_blank" rel="noreferrer" className='mt-4 w-full bg-primary-container text-on-primary-container hover:bg-primary/20 transition-colors font-label-md text-label-md uppercase h-10 rounded flex items-center justify-center gap-2'>
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Hubungi Penjual
                </a>
              </div>
            </div>
          ))}

          {activeTab === 'acara' && events.length === 0 && (
            <article className='bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col'>
              <div className='h-48 skeleton'></div>
              <div className='p-md flex flex-col gap-sm flex-grow'>
                <div className='h-4 w-1/2 skeleton rounded'></div>
                <div className='h-6 w-full skeleton rounded'></div>
                <div className='h-6 w-3/4 skeleton rounded'></div>
                <div className='mt-auto h-4 w-2/3 skeleton rounded'></div>
              </div>
            </article>
          )}

          {activeTab === 'umkm' && umkms.length === 0 && (
            <div className="col-span-full p-xl text-center text-on-surface-variant">Belum ada UMKM.</div>
          )}
        </div>
      </main>
    </>
  );
}
