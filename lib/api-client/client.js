const defaultFetcher = (...args) => fetch(...args);

async function request(baseUrl, fetcher, path, options = {}) {
  const response = await fetcher(`${baseUrl}${path}`, { headers: { 'content-type': 'application/json', ...(options.headers || {}) }, ...options });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.ok === false) throw new Error(payload.error || `request_failed_${response.status}`);
  return payload;
}

export function createApiClient({ baseUrl = 'http://localhost:8000', fetcher = defaultFetcher } = {}) {
  let token = '';
  const authenticated = (options = {}) => ({ ...options, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) } });
  return {
    setToken: (value) => { token = value || ''; },
    signIn: (input) => request(baseUrl, fetcher, '/api/auth/signin', { method: 'POST', body: JSON.stringify(input) }),
    signUp: (input) => request(baseUrl, fetcher, '/api/auth/signup', { method: 'POST', body: JSON.stringify(input) }),
    listPosts: async () => (await request(baseUrl, fetcher, '/api/posts', authenticated())).posts || [],
    createPost: (input) => request(baseUrl, fetcher, '/api/posts', authenticated({ method: 'POST', body: JSON.stringify(input) })),
  };
}

export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
export const apiClient = createApiClient({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000' });
