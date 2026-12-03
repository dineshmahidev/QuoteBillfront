const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'https://temp.krishilab25.in').replace(/\/+$/, '');

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

async function request(url, options = {}) {
  const fullUrl = url.startsWith('http') ? url : `${API_BASE}${url}`;
  const res = await fetch(fullUrl, {
    ...options,
    headers: { ...JSON_HEADERS, ...(options.headers || {}) },
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}`);
  }
  return res.json();
}

export async function fetchAllFromBackend() {
  const [quotations, bills, settings] = await Promise.all([
    request('/api/quotations'),
    request('/api/bills'),
    request('/api/settings'),
  ]);
  return { quotations, bills, settings };
}

export function apiCreateQuotation(quote) {
  return request('/api/quotations', {
    method: 'POST',
    body: JSON.stringify(quote),
  });
}

export function apiUpdateQuotation(quote) {
  return request(`/api/quotations/${encodeURIComponent(quote.id)}`, {
    method: 'PUT',
    body: JSON.stringify(quote),
  });
}

export function apiDeleteQuotation(code) {
  return request(`/api/quotations/${encodeURIComponent(code)}`, {
    method: 'DELETE',
  });
}

export function apiCreateBill(bill) {
  return request('/api/bills', {
    method: 'POST',
    body: JSON.stringify(bill),
  });
}

export function apiUpdateBill(bill) {
  return request(`/api/bills/${encodeURIComponent(bill.id)}`, {
    method: 'PUT',
    body: JSON.stringify(bill),
  });
}

export function apiDeleteBill(code) {
  return request(`/api/bills/${encodeURIComponent(code)}`, {
    method: 'DELETE',
  });
}

export function apiSaveSettings(settings) {
  return request('/api/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}


export function apiLogin(email, password) {
  return request('/api/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function apiFetchUsers() {
  return request('/api/users');
}

export function apiCreateUser(user) {
  return request('/api/users', {
    method: 'POST',
    body: JSON.stringify(user),
  });
}

export function apiUpdateUser(id, payload) {
  return request(`/api/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function apiDeleteUser(id) {
  return request(`/api/users/${id}`, {
    method: 'DELETE',
  });
}


export function apiFetchProducts() {
  return request('/api/products');
}

export function apiCreateProduct(product) {
  return request('/api/products', {
    method: 'POST',
    body: JSON.stringify(product),
  });
}

export function apiUpdateProduct(id, payload) {
  return request(`/api/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function apiDeleteProduct(id) {
  return request(`/api/products/${id}`, {
    method: 'DELETE',
  });
}


export function apiFetchTrashedQuotes() {
  return request('/api/quotations-trash');
}

export function apiRestoreQuote(code) {
  return request(`/api/quotations/${encodeURIComponent(code)}/restore`, {
    method: 'POST',
  });
}

export function apiForceDeleteQuote(code) {
  return request(`/api/quotations/${encodeURIComponent(code)}/force`, {
    method: 'DELETE',
  });
}

export function apiFetchTrashedBills() {
  return request('/api/bills-trash');
}

export function apiRestoreBill(code) {
  return request(`/api/bills/${encodeURIComponent(code)}/restore`, {
    method: 'POST',
  });
}

export function apiForceDeleteBill(code) {
  return request(`/api/bills/${encodeURIComponent(code)}/force`, {
    method: 'DELETE',
  });
}
