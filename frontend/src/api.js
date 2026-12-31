export const API = "http://localhost:5000/api";

export function clearSession() {
  ["token", "role", "name"].forEach((key) => localStorage.removeItem(key));
}

// fetch that sends the login token and handles an expired session
export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { ...options.headers, ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (res.status === 401 && token) {
    clearSession();
    window.location.assign("/login");
  }
  return res;
}
