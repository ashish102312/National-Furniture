const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

const TOKEN_STORAGE_KEY = 'nfi_admin_token';

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage restriction
  }
}

async function request(path, options = {}) {
  const { method = 'GET', body, auth = false, signal } = options;

  const headers = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const error = new Error(payload?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.errors = payload?.errors;
    throw error;
  }

  return payload;
}

export const api = {
  health: () => request('/health'),

  // Categories
  getCategories: () => request('/categories'),

  // Products
  getProducts: (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        searchParams.set(key, String(val));
      }
    });
    const qs = searchParams.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getFeaturedProducts: (limit = 6) => request(`/products/featured?limit=${limit}`),
  getProductBySlug: (slug) => request(`/products/${encodeURIComponent(slug)}`),

  // Collections & Journal
  getCollections: () => request('/collections'),
  getArticles: () => request('/articles'),
  getArticleBySlug: (slug) => request(`/articles/${encodeURIComponent(slug)}`),

  // Enquiries & Newsletter
  submitEnquiry: (data) => request('/enquiries', { method: 'POST', body: data }),
  subscribeNewsletter: (data) => request('/newsletter/subscribe', { method: 'POST', body: data }),
  unsubscribeNewsletter: (data) => request('/newsletter/unsubscribe', { method: 'POST', body: data }),

  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  me: () => request('/auth/me', { auth: true }),
  logout: () => request('/auth/logout', { method: 'POST', auth: true }),

  // Admin
  adminOverview: () => request('/admin/overview', { auth: true }),
  adminGetProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/admin/products${qs ? `?${qs}` : ''}`, { auth: true });
  },
  adminCreateProduct: (data) => request('/admin/products', { method: 'POST', body: data, auth: true }),
  adminUpdateProduct: (id, data) => request(`/admin/products/${id}`, { method: 'PUT', body: data, auth: true }),
  adminDeleteProduct: (id) => request(`/admin/products/${id}`, { method: 'DELETE', auth: true }),

  adminGetCategories: () => request('/admin/categories', { auth: true }),
  adminCreateCategory: (data) => request('/admin/categories', { method: 'POST', body: data, auth: true }),
  adminUpdateCategory: (id, data) => request(`/admin/categories/${id}`, { method: 'PUT', body: data, auth: true }),
  adminDeleteCategory: (id) => request(`/admin/categories/${id}`, { method: 'DELETE', auth: true }),

  adminGetCollections: () => request('/admin/collections', { auth: true }),
  adminCreateCollection: (data) => request('/admin/collections', { method: 'POST', body: data, auth: true }),
  adminUpdateCollection: (id, data) => request(`/admin/collections/${id}`, { method: 'PUT', body: data, auth: true }),
  adminDeleteCollection: (id) => request(`/admin/collections/${id}`, { method: 'DELETE', auth: true }),

  adminGetArticles: () => request('/admin/articles', { auth: true }),
  adminCreateArticle: (data) => request('/admin/articles', { method: 'POST', body: data, auth: true }),
  adminUpdateArticle: (id, data) => request(`/admin/articles/${id}`, { method: 'PUT', body: data, auth: true }),
  adminDeleteArticle: (id) => request(`/admin/articles/${id}`, { method: 'DELETE', auth: true }),

  adminGetEnquiries: (status = '') =>
    request(`/admin/enquiries${status ? `?status=${encodeURIComponent(status)}` : ''}`, { auth: true }),
  adminUpdateEnquiry: (id, data) => request(`/admin/enquiries/${id}`, { method: 'PATCH', body: data, auth: true }),

  adminGetSubscribers: (status = '') =>
    request(`/admin/newsletter${status ? `?status=${encodeURIComponent(status)}` : ''}`, { auth: true }),
  adminUpdateSubscriber: (id, data) => request(`/admin/newsletter/${id}`, { method: 'PATCH', body: data, auth: true }),
};
