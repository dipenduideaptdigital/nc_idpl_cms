import { useEffect, useState } from 'react';
import { MoveLeft, MoveRight } from 'lucide-react';
import Reveal from '../../animations/Reveal';
import useTimedCarousel from '../../animations/useTimedCarousel';
import { Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import splash from '../../assets/nc_logo/bush3.png';
import fallbackImage from '../../assets/nc_home/gallery1.png';
import { getPublicWorkshopPages } from '../../api/workshops';
import { getUpcomingWorkshopCards, workshopToday } from '../../utils/workshopSchedule';

const desktopCopyAlignment = 'lg:-translate-x-5 xl:-translate-x-8';

const resolveImage = (image) => {
  const path = typeof image === 'object' ? image?.url || image?.src || image?.path : image;
  if (!path || typeof path !== 'string') return fallbackImage;
  if (/^(https?:|data:|\/src\/|\/assets\/|\/@fs\/)/.test(path)) return path;
  const base = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace('/api/v1', '').replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
};

export default function PrakritiUpcomingEventsSection({ data = {} }) {
  const [workshopPages, setWorkshopPages] = useState([]);
  const [status, setStatus] = useState('loading');
  const [today, setToday] = useState(workshopToday);

  useEffect(() => {
    let active = true;
    getPublicWorkshopPages()
      .then((pages) => {
        if (!active) return;
        setWorkshopPages(pages);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const refreshToday = () => setToday(workshopToday());
    const timer = window.setInterval(refreshToday, 60000);
    document.addEventListener('visibilitychange', refreshToday);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshToday);
    };
  }, []);

  const events = getUpcomingWorkshopCards(workshopPages, today);
  const heading = data.heading || 'Upcoming Workshops';
  const customText = data.subtext && !data.subtext.includes('It is a long') ? data.subtext : '';
  const { frameRef, frameEvents, index, previous, next } = useTimedCarousel(events.length, 3000);
  const event = events[index];
  const eventTitle = event?.title || 'Upcoming Workshop';
  const canNavigate = events.length > 1;
  const nextEvent = canNavigate ? events[(index + 1) % events.length] : null;
  const navigationClass = 'inline-flex h-11 w-11 items-center justify-center text-white transition-colors enabled:cursor-pointer enabled:hover:text-[#a9cd7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-45';

  return (
    <section data-prakriti-step="workshops" data-nav-theme="light" className="relative overflow-hidden bg-white px-5 pb-12 pt-7 font-outfit sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
      <img src={splash} alt="" aria-hidden="true" className="pointer-events-none absolute -left-20 -top-28 w-[320px] max-w-none opacity-20 sm:-left-16 sm:-top-32 sm:w-[440px]" />
      <div className="relative mx-auto max-w-[440px] md:max-w-[540px] lg:max-w-[920px]">
        <div className={desktopCopyAlignment}>
          <Reveal direction="right" amount={0.2} duration={1.4}>
            <h2 className="text-[1.7rem] font-bold uppercase leading-tight text-[#09242b] sm:text-[2rem]">{heading}</h2>
          </Reveal>
          {status === 'error' && <p role="status" className="mt-6 text-[#09242b]">Upcoming events could not be loaded. Refresh the page to try again.</p>}
          {status === 'loading' && !events.length && <p role="status" className="mt-6 text-[#09242b]">Loading upcoming events…</p>}
          {status === 'ready' && !events.length && <p className="mt-6 text-[#09242b]">New events will be announced soon.</p>}
        </div>
        {event && (
          <div ref={frameRef} {...frameEvents} className="mt-5 grid items-start gap-5 sm:mt-7 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.68fr)_minmax(0,0.83fr)] lg:items-stretch lg:gap-0">
            <div className={`flex min-w-0 flex-col items-start gap-3 lg:grid lg:grid-rows-2 lg:justify-items-start lg:gap-0 lg:pr-9 ${desktopCopyAlignment}`}>
              {customText ? (
                <div className="max-w-60 whitespace-pre-line text-lg font-semibold leading-[1.15] text-[#646862] sm:text-[1.35rem]" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(customText) }} />
              ) : (
                <p className="max-w-60 text-lg font-semibold leading-[1.15] text-[#646862] sm:text-[1.35rem]">
                  Learn together through hands-on experiences with nature.
                </p>
              )}
              <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-consultation-modal'))} className="inline-flex min-h-11 cursor-pointer items-center self-start border-b border-[#bad4a3] text-left text-base font-semibold text-[#4a7a34] transition-colors hover:border-[#4a7a34] hover:text-[#2e5920] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#477230]">
                {data.buttonText || 'Reserve Your Seat'}
              </button>
            </div>
            <div className="relative isolate mt-2 aspect-square w-full min-w-0 self-start lg:mt-7">
              <div aria-hidden="true" className="pointer-events-none absolute -left-3 -top-3 bottom-4 right-5 overflow-hidden bg-[#d2d3d1] shadow-sm sm:right-8 lg:-left-5 lg:-top-5 lg:bottom-10 lg:right-11">
                {nextEvent && (
                  <img src={resolveImage(nextEvent.image)} alt="" className="h-full w-full object-cover opacity-65" />
                )}
              </div>
              <Link to={event.url} aria-label={`Explore ${eventTitle}`} className="group relative block h-full overflow-hidden bg-white shadow-[0_2px_6px_#0003] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#477230]">
                <img src={resolveImage(event.image)} alt={eventTitle} className="h-full w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.02]" />
              </Link>
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-3 bg-[#06252c] px-5 pb-3 pt-5 text-white lg:mt-7 lg:min-h-[208px] lg:self-center lg:pt-6">
              <div>
                <h3 className="break-words text-xl font-medium uppercase leading-[1.12] sm:text-2xl">
                  <Link to={event.url} className="transition-colors hover:text-[#a9cd7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{eventTitle}</Link>
                </h3>
                {(event.date || event.venue) && <p className="sr-only">{[event.date, event.venue].filter(Boolean).join(' · ')}</p>}
              </div>
              <div className="flex min-h-11 flex-wrap items-center gap-1">
                <span aria-label={`Workshop ${index + 1} of ${events.length}`} className="pr-2 text-base font-medium tabular-nums">{index + 1}/{events.length}</span>
                <button type="button" onClick={previous} disabled={!canNavigate} aria-label="Previous workshop" className={navigationClass}>
                  <MoveLeft size={26} strokeWidth={1.4} aria-hidden="true" />
                </button>
                <button type="button" onClick={next} disabled={!canNavigate} aria-label="Next workshop" className={navigationClass}>
                  <MoveRight size={26} strokeWidth={1.4} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
