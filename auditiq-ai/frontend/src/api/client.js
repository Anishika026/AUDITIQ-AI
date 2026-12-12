export async function api(path, { method = "GET", body, form } = {}) {
  const token = localStorage.getItem("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  if (body) headers["Content-Type"] = "application/json";
  const res = await fetch(path, { method, headers, body: form ?? (body ? JSON.stringify(body) : undefined) });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).detail || `Request failed (${res.status})`);
  return res.json();
}
export async function login(email, password) {
  const form = new URLSearchParams({ username: email, password });
  const res = await fetch("/api/auth/login", { method: "POST", body: form });
  if (!res.ok) throw new Error("Incorrect email or password");
  const data = await res.json();
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data.user;
}
