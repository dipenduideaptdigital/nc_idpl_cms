import React from 'react';
import Reveal from '../../animations/Reveal';
import { Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import splash from '../../assets/nc_logo/bush3.png';
import fallbackImage from '../../assets/nc_home/gallery1.png';

const resolveImage = (image) => {
  const path = typeof image === 'object' ? image?.url || image?.src || image?.path : image;
  if (!path || typeof path !== 'string') return fallbackImage;
  if (/^(https?:|data:|\/src\/|\/assets\/|\/@fs\/)/.test(path)) return path;
  const base = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace('/api/v1', '').replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
};

export default function PrakritiUpcomingEventsSection({ data = {} }) {
  const event = (data.workshops || data.cards || data.items || [])[0] || {};
  const eventTitle = event.title || 'TERRARIUM WORKSHOP';
  const heading = !data.heading || data.heading.toUpperCase() === 'UPCOMING WORKSHOPS' ? 'UPCOMING EVENTS' : data.heading;
  const customText = data.subtext && !data.subtext.includes('It is a long') ? data.subtext : '';

  return (
    <section data-prakriti-step="workshops" data-nav-theme="light" className="relative overflow-hidden bg-white px-6 py-10 sm:px-12 sm:py-14 md:py-16 lg:px-20 lg:py-20 font-kanit">
      <img src={splash} alt="" aria-hidden="true" className="pointer-events-none absolute -left-24 top-4 w-[500px] max-w-none sm:w-[620px] opacity-90" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal direction="right" amount={0.2} duration={1.4}>
          <h2 className="text-3xl sm:text-4xl font-semibold uppercase text-[#09242b]">{heading}</h2>
        </Reveal>
        <div className="mt-8 md:mt-14 lg:mt-16 grid items-stretch gap-0 md:grid-cols-2 md:px-8 pb-0 md:pb-8">
          <div className="relative aspect-square md:-translate-y-6">
            <img src={resolveImage(event.image)} alt={eventTitle} className="h-full w-full object-cover" />
          </div>
          <div className="relative md:aspect-square md:translate-y-6 bg-[#06252c] text-white p-6 lg:p-12 flex flex-col justify-center">
            <Reveal direction="left" amount={0.2} duration={1.4}>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium uppercase leading-tight max-w-xs">{eventTitle}</h3>
            <div className="mt-5 lg:mt-8 space-y-4 text-sm md:text-xs lg:text-base leading-snug text-white/75">
              {customText ? <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(customText) }} /> : <><p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p><p>When designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset’s Body Type sheets.</p></>}
            </div>
            <div className="mt-5 lg:mt-8 flex flex-wrap gap-3">
              <Link to="/prakriti-lab/activities/expert-led-nature-workshops" className="bg-[#6CA844] px-5 py-2 text-sm text-white transition-colors hover:bg-[#568c36]">Explore</Link>
              <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-consultation-modal'))} className="bg-[#6CA844] px-5 py-2 text-sm text-white transition-colors hover:bg-[#568c36]">Book your Seat</button>
            </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
