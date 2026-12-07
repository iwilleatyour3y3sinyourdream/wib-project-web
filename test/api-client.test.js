import test from 'node:test';
import assert from 'node:assert/strict';
import { createApiClient } from '../lib/api-client/client.js';
import { dataStateCopy } from '../components/data-state/data-state.js';

test('api client builds typed auth and feed requests', async () => {
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, options });
    return new Response(JSON.stringify({ ok: true, user: { id: 'u1' }, session: { token: 'token-1' }, posts: [] }), { status: 200 });
  };
  const api = createApiClient({ baseUrl: 'http://localhost:8000', fetcher });
  const session = await api.signIn({ email: 'a@example.com', password: 'secret' });
  api.setToken(session.session.token);
  await api.listPosts();
  assert.equal(calls[0].url, 'http://localhost:8000/api/auth/signin');
  assert.equal(calls[1].url, 'http://localhost:8000/api/posts');
  assert.equal(calls[0].options.method, 'POST');
  assert.equal(calls[1].options.headers.Authorization, 'Bearer token-1');
});

test('api client converts non-OK responses to useful errors', async () => {
  const api = createApiClient({ fetcher: async () => new Response(JSON.stringify({ error: 'invalid' }), { status: 400 }) });
  await assert.rejects(() => api.listPosts(), /invalid/);
});

test('data states have honest labels', () => {
  assert.match(dataStateCopy('loading'), /memuat/i);
  assert.match(dataStateCopy('empty'), /belum/i);
  assert.match(dataStateCopy('error'), /gagal/i);
  assert.match(dataStateCopy('ready'), /tersedia/i);
});
