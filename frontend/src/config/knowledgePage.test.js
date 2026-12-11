import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeKnowledgePage } from './knowledgePage.js';

test('retains the existing banner before any settings are saved', () => {
  assert.deepEqual(normalizeKnowledgePage({}), { heading: 'our blog', backgroundImage: null });
});

test('explicit removals survive loading and saving without restoring defaults', () => {
  const saved = JSON.parse(JSON.stringify({ heading: '', backgroundImage: '' }));
  assert.deepEqual(normalizeKnowledgePage(saved), saved);
});

test('keeps heading and image edits independent', () => {
  assert.deepEqual(normalizeKnowledgePage({ heading: '', backgroundImage: '/uploads/banner.webp' }), {
    heading: '', backgroundImage: '/uploads/banner.webp',
  });
  assert.deepEqual(normalizeKnowledgePage({ heading: 'Knowledge', backgroundImage: '' }), {
    heading: 'Knowledge', backgroundImage: '',
  });
});
