import { useEffect, useId, useMemo, useRef, useState } from 'react';
import ActivityArchive from './ActivityArchive';
import PrakritiUpcomingWorkshopsSection from './PrakritiUpcomingWorkshopsSection';
import { groupWorkshops, workshopToday } from '../../utils/workshopSchedule';

export default function ActivityWorkshops({ title, events = {}, archive = {}, workshops = [], loadError = false }) {
  const [selected, setSelected] = useState('upcoming');
  const [today, setToday] = useState(workshopToday);
  const id = useId();
  const buttons = useRef({});
  const groups = useMemo(() => groupWorkshops({ workshops, events, archive }, today), [workshops, events, archive, today]);
  const tabs = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'archive', label: 'Archive' },
  ];
  const active = tabs.some((tab) => tab.key === selected) ? selected : tabs[0]?.key;
  const upcomingData = {
    heading: events.heading || `Upcoming ${title}`,
    subtext: events.description,
    buttonText: events.buttonLabel,
    workshops: groups.upcoming,
  };

  useEffect(() => {
    const refresh = () => setToday(workshopToday());
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const onKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setSelected(tabs[next].key);
    buttons.current[tabs[next].key]?.focus();
  };

  return (
    <>
      {loadError && <p role="status" className="mx-auto max-w-7xl px-6 py-6 text-[#727272]">Workshop listings could not be loaded. Please refresh the page to try again.</p>}
      {events.visible !== false && (!loadError || groups.upcoming.length > 0) && (
        <PrakritiUpcomingWorkshopsSection data={upcomingData} />
      )}

      {archive.visible !== false && <section className="bg-white pt-20 lg:pt-28 text-[#06232B] font-kanit" aria-label={`${title} listings`}>
      <div className="px-6 sm:px-12 lg:px-20">
        <div role="tablist" aria-label="Event schedule" className="mx-auto flex max-w-7xl gap-8 border-b border-[#6CA844]/25">
          {tabs.map((tab, index) => (
            <button key={tab.key} ref={(element) => { buttons.current[tab.key] = element; }}
              type="button" role="tab" id={`${id}-${tab.key}`} aria-controls={`${id}-${tab.key}-panel`}
              aria-selected={active === tab.key} tabIndex={active === tab.key ? 0 : -1}
              onClick={() => setSelected(tab.key)} onKeyDown={(event) => onKeyDown(event, index)}
              className={`-mb-px border-b-2 px-1 pb-4 text-lg sm:text-xl font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844] ${active === tab.key ? 'border-[#6CA844] text-[#477230]' : 'border-transparent text-[#727272] hover:text-[#477230]'}`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((tab) => (
        <div key={tab.key} role="tabpanel" id={`${id}-${tab.key}-panel`} aria-labelledby={`${id}-${tab.key}`}
          hidden={active !== tab.key} tabIndex={0} className="focus-visible:outline-[#6CA844]">
          {active === tab.key && (!loadError || groups[tab.key].length > 0) && (
            <ActivityArchive embedded title={title} variant={tab.key} data={{
              heading: tab.key === 'upcoming' ? upcomingData.heading : archive.heading,
              items: groups[tab.key],
            }} />
          )}
        </div>
      ))}
      </section>}
    </>
  );
}
