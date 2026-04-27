/**
 * Centralized API helper for the Flask backend.
 * Uses the Vite proxy (/api -> http://127.0.0.1:5000)
 */
const API = 'http://127.0.0.1:5000';

export async function fetchAll(table) {
  const r = await fetch(`${API}/${table}`);
  if (!r.ok) throw new Error(`Failed to fetch ${table}`);
  return r.json();
}

export async function fetchStats() {
  const r = await fetch(`${API}/stats`);
  if (!r.ok) throw new Error('Failed to fetch stats');
  return r.json();
}

export async function fetchFullData() {
  const r = await fetch(`${API}/full_data`);
  if (!r.ok) throw new Error('Failed to fetch full data');
  return r.json();
}

export async function createRecord(table, data) {
  const r = await fetch(`${API}/${table}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const res = await r.json();
  if (!r.ok) throw new Error(res.error || 'Create failed');
  return res;
}

export async function updateRecord(table, id, data) {
  const r = await fetch(`${API}/${table}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const res = await r.json();
  if (!r.ok) throw new Error(res.error || 'Update failed');
  return res;
}

export async function deleteRecord(table, id) {
  const r = await fetch(`${API}/${table}/${id}`, {
    method: 'DELETE'
  });
  const res = await r.json();
  if (!r.ok) throw new Error(res.error || 'Delete failed');
  return res;
}
