import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import NatureNavbar from '../nature_homepage/NatureNavbar';
import NatureFooter from '../nature_homepage/NatureFooter';
import SiteBreadcrumb from '../shared/SiteBreadcrumb';
import GetInTouch from '../shared/GetInTouch';
import WhatsAppButton from '../shared/WhatsAppButton';
import GlobalFormModal from '../dynamic-forms/GlobalFormModal';

const MainLayout = ({ children, lightBackground = false, showBreadcrumb = false }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingFormSlug, setBookingFormSlug] = useState('');

  useEffect(() => {
    const handleOpenModal = (event) => {
      const slug = event.detail?.bookingFormSlug;
      setBookingFormSlug(typeof slug === 'string' ? slug.trim() : '');
      setIsModalOpen(true);
    };
    const handleCloseModal = () => setIsModalOpen(false);
    
    window.addEventListener('open-consultation-modal', handleOpenModal);
    window.addEventListener('close-consultation-modal', handleCloseModal);
    
    return () => {
      window.removeEventListener('open-consultation-modal', handleOpenModal);
      window.removeEventListener('close-consultation-modal', handleCloseModal);
    };
  }, []);

  return (
    <div className={`font-sans antialiased min-h-screen flex flex-col overflow-x-hidden relative ${lightBackground ? 'bg-white text-zinc-900' : 'bg-[#070e06] text-white'}`}>
      <NatureNavbar solidBackground={lightBackground} />

      <main className="flex-grow pt-24">
        {showBreadcrumb && <SiteBreadcrumb />}
        {children || <Outlet />}
      </main>

      <NatureFooter />
      <WhatsAppButton />

      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 animate-fade-in">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div data-lenis-prevent className="relative bg-white text-zinc-900 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto z-10 transition-transform duration-300 transform scale-100 flex flex-col">
            <GetInTouch
              key={`consultation-${bookingFormSlug}`}
              isModal={true}
              bookingFormSlug={bookingFormSlug}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}

      <GlobalFormModal />
      
    </div>
  );
};

export default MainLayout;
