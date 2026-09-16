export const API_BASE = 'http://localhost:5000/api';

export function getAuthToken() {
  const token = localStorage.getItem("token");
  if (!token || !String(token).trim()) return null;
  return String(token).trim();
}

export function getAuthHeaders(extraHeaders = {}) {
  const token = localStorage.getItem("token");
  if (!token || !String(token).trim()) return { ...extraHeaders };
  return { ...extraHeaders, Authorization: `Bearer ${localStorage.getItem("token")}` };
}

export async function apiFetch(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = localStorage.getItem("token");

  if (token && String(token).trim()) {
    headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  }

  if (options.body && !headers["Content-Type"] && !headers["content-type"]) {
    headers["Content-Type"] = 'application/json';
  }

  const res = await fetch(url, { ...options, headers });
  const text = await res.text();

  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (err) {
      data = { message: text };
    }
  }

  if (!res.ok) {
    throw new Error(data?.message || 'Request failed');
  }

  return data;
}
