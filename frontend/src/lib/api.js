const SESSION_KEY = "destino-session";
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
export const isDemoMode = !API_URL;

export async function requestApi(path, options = {}) {
  const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  const response = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "The request could not be completed.");
  return data;
}
