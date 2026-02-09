export const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function post(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body)
  });

  const data = await res.json().catch(() => ({}));

  return { ok: res.ok, status: res.status, ...data };
}

export async function get(path) {
  const res = await fetch(`${API}${path}`, {
    method: "GET", 
    credentials: "include",
    headers: { "Content-Type": "application/json" }
  });

  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

export async function del(path) {
  const res = await fetch(`${API}${path}`, { 
    method: 'DELETE',
    credentials: 'include'
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, ...data };
}
