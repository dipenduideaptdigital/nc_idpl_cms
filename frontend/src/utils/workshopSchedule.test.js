import test from 'node:test';
import assert from 'node:assert/strict';
import { workshopToday, isWorkshopDate, workshopDateError, workshopPlacement, groupWorkshops, workshopPageToCard, getUpcomingWorkshopCards } from './workshopSchedule.js';

test('archives after the final calendar day in India, including ongoing events', () => {
  const event = { startDate: '2026-12-06', endDate: '2026-12-08' };
  const before = workshopToday(new Date('2026-12-08T18:29:59Z'));
  const after = workshopToday(new Date('2026-12-08T18:30:00Z'));
  assert.equal(before, '2026-12-08');
  assert.equal(after, '2026-12-09');
  assert.equal(workshopPlacement(event, before), 'upcoming');
  assert.equal(workshopPlacement(event, after), 'archive');
  assert.equal(workshopPlacement({ startDate: '2026-12-08' }, after), 'archive');
  assert.equal(workshopPlacement({ startDate: '2026-12-10' }, before), 'upcoming');
});

test('keeps legacy manual placement without guessing free-text dates', () => {
  assert.equal(workshopPlacement({ date: '22nd March, 2026', placement: 'upcoming' }), 'upcoming');
  assert.equal(workshopPlacement({ placement: 'archive' }), 'archive');
  assert.equal(workshopPlacement({ startDate: '2026-12-01', placement: 'upcoming' }, '2026-12-08'), 'archive');
});

test('rejects impossible dates, orphan end dates, and reversed ranges', () => {
  assert.equal(isWorkshopDate('2026-02-30'), false);
  assert.equal(isWorkshopDate('2028-02-29'), true);
  assert.equal(isWorkshopDate('12/08/2026'), false);
  assert.ok(workshopDateError({ endDate: '2026-12-08' }));
  assert.ok(workshopDateError({ startDate: '2026-12-08', endDate: '2026-12-07' }));
  assert.equal(workshopDateError({ startDate: '2026-12-08', endDate: '2026-12-08' }), '');
  assert.equal(workshopDateError({}), '');
});

test('sorts both tabs, keeps undated records last, deduplicates linked records', () => {
  const result = groupWorkshops({
    workshops: [
      { id: 'old', startDate: '2026-11-01' },
      { id: 'later', startDate: '2026-12-20' },
      { id: 'soon', startDate: '2026-12-09' },
      { id: 'recent', startDate: '2026-12-01', endDate: '2026-12-07' },
    ],
    events: { items: [{ id: 'soon' }, { id: 'undated' }] },
    archive: { items: [{ id: 'manual' }] },
  }, '2026-12-08');
  assert.deepEqual(result.upcoming.map((item) => item.id), ['soon', 'later', 'undated']);
  assert.deepEqual(result.archive.map((item) => item.id), ['recent', 'old', 'manual']);
  assert.deepEqual(groupWorkshops({}), { upcoming: [], archive: [] });
});

test('maps backend dates and links while preserving workshop content', () => {
  const card = workshopPageToCard({ id: 1, title: 'Field trip', slug: 'workshops/trip', content: {
    startDate: '2026-12-20', endDate: '2026-12-21', thumbnail: '/uploads/trip.webp',
    blocks: [{ type: 'workshopDetails', data: { date: '20–21 December', venue: 'Kolkata' } }],
  } });
  assert.equal(card.startDate, '2026-12-20');
  assert.equal(card.endDate, '2026-12-21');
  assert.equal(card.date, '20–21 December');
  assert.equal(card.linkUrl, '/workshops/trip');
  assert.equal(card.image, '/uploads/trip.webp');
});

test('lists only published workshop pages marked upcoming and excludes ended workshops', () => {
  const page = { template: 'workshop-page', status: 'PUBLISHED' };
  const events = getUpcomingWorkshopCards([
    { ...page, id: 'later', fullPath: '/workshops/later', content: { placement: 'upcoming', startDate: '2026-12-10' } },
    { ...page, id: 'soon', fullPath: '/workshops/soon', content: { placement: 'upcoming', startDate: '2026-12-08' } },
    { ...page, id: 'undated', fullPath: '/workshops/undated', content: { placement: 'upcoming' } },
    { ...page, id: 'ended', content: { placement: 'upcoming', startDate: '2026-12-07' } },
    { ...page, id: 'archive', content: { placement: 'archive', startDate: '2026-12-12' } },
    { ...page, id: 'unmarked', content: {} },
    { ...page, id: 'draft', status: 'DRAFT', content: { placement: 'upcoming' } },
    { ...page, id: 'activity', template: 'prakriti-activity-page', content: { placement: 'upcoming' } },
  ], '2026-12-08');

  assert.deepEqual(events.map(({ url }) => url), ['/workshops/soon', '/workshops/later', '/workshops/undated']);
});
