export function workshopToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type) => parts.find((item) => item.type === type).value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function isWorkshopDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function workshopDateError({ startDate, endDate }) {
  if (startDate && !isWorkshopDate(startDate)) return 'Choose a valid start date.';
  if (endDate && !isWorkshopDate(endDate)) return 'Choose a valid end date.';
  if (endDate && !startDate) return 'Choose a start date before setting the end date.';
  if (startDate && endDate && endDate < startDate) return 'The end date cannot be before the start date.';
  return '';
}

export function formatWorkshopDates(startDate, endDate) {
  if (!isWorkshopDate(startDate)) return '';
  const format = (date) => new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(`${date}T00:00:00Z`));
  return isWorkshopDate(endDate) && endDate > startDate
    ? `${format(startDate)} – ${format(endDate)}` : format(startDate);
}

export function workshopPlacement(item, today = workshopToday()) {
  if (isWorkshopDate(item.startDate) && !workshopDateError(item)) {
    return (item.endDate || item.startDate) < today ? 'archive' : 'upcoming';
  }
  return item.placement === 'archive' ? 'archive' : 'upcoming';
}

export function groupWorkshops({ workshops = [], events = {}, archive = {} }, today = workshopToday()) {
  const items = [
    ...(Array.isArray(workshops) ? workshops : []),
    ...(Array.isArray(events.items) ? events.items.map((item) => ({ ...item, placement: 'upcoming' })) : []),
    ...(Array.isArray(archive.items) ? archive.items.map((item) => ({ ...item, placement: 'archive' })) : []),
  ];
  const groups = { upcoming: [], archive: [] };
  const seen = new Set();
  for (const item of items) {
    if (!item) continue;
    const key = item.id ? `id:${item.id}` : item.url || item.linkUrl || item.buttonUrl;
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    const group = workshopPlacement(item, today);
    groups[group].push({ ...item, date: item.date || formatWorkshopDates(item.startDate, item.endDate) });
  }
  for (const group of ['upcoming', 'archive']) {
    groups[group].sort((a, b) => {
      const dateA = group === 'archive' ? a.endDate || a.startDate : a.startDate;
      const dateB = group === 'archive' ? b.endDate || b.startDate : b.startDate;
      const validA = isWorkshopDate(dateA), validB = isWorkshopDate(dateB);
      if (!validA || !validB) return Number(validB) - Number(validA);
      return group === 'archive' ? dateB.localeCompare(dateA) : dateA.localeCompare(dateB);
    });
  }
  return groups;
}

export function workshopPageToCard(page) {
  const content = page.content || {};
  const blocks = content.blocks || [];
  const details = blocks.find((block) => block.type === 'workshopDetails')?.data || {};
  const hero = blocks.find((block) => block.type === 'workshopHero')?.data || {};
  const gallery = blocks.find((block) => block.type === 'workshopGallery')?.data || {};
  const url = page.fullPath || `/${page.slug}`;
  return {
    id: page.id, title: details.title || page.title,
    image: content.thumbnail || hero.backgroundImage || gallery.image1 || page.featuredImage?.url || '',
    venue: content.venue || details.venue || '', date: details.date || '',
    startDate: content.startDate || '', endDate: content.endDate || '',
    placement: content.placement || 'upcoming', url, buttonUrl: url, linkUrl: url,
  };
}

export function getUpcomingWorkshopCards(pages, today) {
  const workshops = pages
    .filter((page) => page.template === 'workshop-page' && page.status === 'PUBLISHED' && page.content?.placement === 'upcoming')
    .map(workshopPageToCard);
  return groupWorkshops({ workshops }, today).upcoming;
}
