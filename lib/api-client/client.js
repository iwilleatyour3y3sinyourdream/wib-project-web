const defaultFetcher = (...args) => fetch(...args);

async function request(baseUrl, fetcher, path, options = {}) {
  const response = await fetcher(`${baseUrl}${path}`, { headers: { 'content-type': 'application/json', ...(options.headers || {}) }, ...options });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.ok === false) throw new Error(payload.error || `request_failed_${response.status}`);
  return payload;
}

export function createApiClient({ baseUrl = '', fetcher = defaultFetcher } = {}) {
  return {
    signIn: (input) => request(baseUrl, fetcher, '/api/auth/signin', { method: 'POST', body: JSON.stringify(input) }),
    signUp: (input) => request(baseUrl, fetcher, '/api/auth/signup', { method: 'POST', body: JSON.stringify(input) }),
    listPosts: async () => (await request(baseUrl, fetcher, '/api/posts')).posts || [],
    createPost: (input) => request(baseUrl, fetcher, '/api/posts', { method: 'POST', body: JSON.stringify(input) }),
    exportData: () => request(baseUrl, fetcher, '/api/export', { method: 'POST' }),
  };
}

export const apiClient = createApiClient({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '' });
