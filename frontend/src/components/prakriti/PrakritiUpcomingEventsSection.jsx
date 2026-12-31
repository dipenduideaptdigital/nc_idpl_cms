import { useEffect, useState } from 'react';
import { safeLinkUrl } from '../../utils/safeHtml';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '../../animations/Reveal';
import useTimedCarousel from '../../animations/useTimedCarousel';
import { Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import splash from '../../assets/nc_logo/bush3.png';
import fallbackImage from '../../assets/nc_home/gallery1.png';
import { getPublicWorkshopPages } from '../../api/workshops';
import { getUpcomingWorkshopCards, workshopToday } from '../../utils/workshopSchedule';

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
  const heading = !data.heading || data.heading.toUpperCase() === 'UPCOMING WORKSHOPS' ? 'UPCOMING EVENTS' : data.heading;
  const customText = data.subtext && !data.subtext.includes('It is a long') ? data.subtext : '';
  const { frameRef, frameEvents, index, previous, next } = useTimedCarousel(events.length, 3000);
  const event = events[index];
  const eventTitle = event?.title || 'Upcoming Event';
  const actionClass = 'bg-[#6CA844] px-5 py-2 text-sm text-white transition-colors hover:bg-[#568c36]';
  const navigationClass = 'w-9 h-9 rounded-full bg-[#f0f4ec] hover:bg-[#6CA844] text-zinc-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#477230] disabled:cursor-not-allowed';
  const canNavigate = events.length > 1;

  return (
    <section data-prakriti-step="workshops" data-nav-theme="light" className="relative overflow-hidden bg-white px-6 py-10 sm:px-12 sm:py-14 md:py-16 lg:px-20 lg:py-20 font-kanit">
      <img src={splash} alt="" aria-hidden="true" className="pointer-events-none absolute -left-24 top-4 w-[500px] max-w-none sm:w-[620px] opacity-90" />
      <div ref={frameRef} {...frameEvents} className="relative mx-auto max-w-[940px]">
        <Reveal direction="right" amount={0.2} duration={1.4}>
          <h2 className="text-3xl sm:text-4xl font-semibold uppercase text-[#09242b]">{heading}</h2>
        </Reveal>
        {status === 'error' && <p role="status" className="mt-6 text-[#09242b]">Upcoming events could not be loaded. Refresh the page to try again.</p>}
        {status === 'loading' && !events.length && <p role="status" className="mt-6 text-[#09242b]">Loading upcoming events…</p>}
        {status === 'ready' && !events.length && <p className="mt-6 text-[#09242b]">New events will be announced soon.</p>}
        {event && (
          <article className="mx-auto mt-6 grid max-w-[420px] items-stretch md:mt-10 md:max-w-none md:grid-cols-2 md:pb-5">
            <div className="relative min-w-0 self-start overflow-hidden md:-translate-y-4 xl:-ml-24 min-[1440px]:-ml-48">
                <img
                  src={resolveImage(event.image)}
                  alt={eventTitle}
                  className="block w-full h-auto object-contain"
                />
              </div>
            <div className="my-3 flex items-center justify-center gap-5 md:justify-end md:pr-5 md:col-start-1 md:row-start-2 md:mb-0 md:-translate-y-4">

              <button
                type="button"
                onClick={previous}
                disabled={!canNavigate}
                aria-label="Previous event"
                className={navigationClass}
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={next}
                disabled={!canNavigate}
                aria-label="Next event"
                className={navigationClass}
              >
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

            </div>
            <div className="relative flex min-w-0 flex-col justify-center bg-[#06252c] p-5 text-white md:col-start-2 md:row-start-1 md:translate-y-4 md:p-7 lg:p-8">
              <Reveal direction="left" amount={0.2} duration={1.4}>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium uppercase leading-tight max-w-xs">{eventTitle}</h3>
                {(customText || event.date || event.venue) && (
                  <div className="mt-3 space-y-3 lg:mt-5 text-sm md:text-xs lg:text-base leading-snug text-white/75">
                    {customText && <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(customText) }} />}
                    {event.date && <p>{event.date}</p>}
                    {event.venue && <p>{event.venue}</p>}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-3 lg:mt-6">
                  <Link to={safeLinkUrl(event.url)} aria-label={`Explore ${eventTitle}`} className={actionClass}>Explore</Link>
                  <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-consultation-modal'))} className={actionClass}>
                    Book your Seat
                  </button>
                </div>
              </Reveal>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
