const API_URL = "http://localhost:3001";

export async function api(path, options = {}) {
  const res = await fetch(API_URL + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  return res.json();
}
