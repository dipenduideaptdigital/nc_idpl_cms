import { beforeEach, describe, expect, it, vi } from 'vitest';
import express from 'express';
import request from 'supertest';
import { knowledgePageSchema } from '../../../src/modules/cms/cms.validation.js';
import cmsRouter from '../../../src/modules/cms/cms.routes.js';

const state = vi.hoisted(() => ({ user: null, saved: null, actor: null }));
vi.mock('../../../src/shared/middlewares/authenticate.middleware.js', () => ({
  authenticate: (req, res, next) => {
    if (!state.user) return res.status(401).json({ message: 'Authentication required' });
    req.user = state.user;
    next();
  },
}));
vi.mock('../../../src/modules/cms/cms.repository.js', () => ({
  findSettingByKey: async () => state.saved ? { value: state.saved } : null,
  findSettingsByKeys: async () => [],
  upsertSetting: async (key, value, actor) => {
    state.saved = value;
    state.actor = actor;
    return { key, value };
  },
}));

const app = express();
app.use(express.json());
app.use('/cms', cmsRouter);
app.use((error, req, res, next) => res.status(error.statusCode || 500).json({ message: error.message }));
const endpoint = '/cms/section/knowledge_page';
const admin = (permissions = []) => ({ id: 'editor', systemRole: { slug: 'ADMIN' }, permissions });

beforeEach(() => { state.user = null; state.saved = null; state.actor = null; });

describe('Knowledge page settings', () => {
  it('allows public reading before settings exist', async () => {
    const response = await request(app).get(endpoint);
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({ content: {} });
  });

  it('requires authentication and page.edit to save', async () => {
    const payload = { content: { heading: 'Knowledge', backgroundImage: null } };
    expect((await request(app).put(endpoint).send(payload)).status).toBe(401);
    state.user = admin(['blog.edit']);
    expect((await request(app).put(endpoint).send(payload)).status).toBe(403);
    expect(state.saved).toBeNull();
  });

  it('saves both edits and explicit removals through the CMS with the editor ID', async () => {
    state.user = admin(['page.edit']);
    for (const content of [
      { heading: 'Knowledge', backgroundImage: '/uploads/banner.webp' },
      { heading: '', backgroundImage: '' },
    ]) {
      expect((await request(app).put(endpoint).send({ content })).status).toBe(200);
      expect((await request(app).get(endpoint)).body.data.content).toEqual(content);
      expect(state.actor).toBe('editor');
    }
  });

  it('rejects unsupported fields and invalid values before saving', async () => {
    state.user = admin(['page.edit']);
    for (const content of [
      { heading: 'a'.repeat(151), backgroundImage: '' },
      { heading: 'Knowledge', backgroundImage: 'javascript:alert(1)' },
      { heading: 'Knowledge', backgroundImage: '', postsPerPage: 20 },
      {},
    ]) expect((await request(app).put(endpoint).send({ content })).status).toBe(400);
    expect(state.saved).toBeNull();
  });

  it('accepts the bundled default and media-library URLs', () => {
    for (const backgroundImage of [null, '', '/uploads/banner.webp', 'https://media.example.com/banner.webp']) {
      expect(knowledgePageSchema.safeParse({ content: { heading: '', backgroundImage } }).success).toBe(true);
    }
  });
});
