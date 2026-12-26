const API_BASE = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? "http://localhost:3000" : "")
).replace(/\/+$/, "");

export const apiFetch = async (path, options = {}) => {
    const res = await fetch(`${API_BASE}${path}`, {
        credentials: "include",
        headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
    });

    if (!res.ok) {
        const body = await res.json().catch(() =>({}));
        const err = new Error(body.error || `Login failed(${res.status})`);
        err.status = res.status;
        throw err;
    }
    return res.status === 204 ? null : res.json();
};

export const registerUser = async (user_name, password) => apiFetch("/api/auth/register", {
    method: 'POST',
    body: JSON.stringify({ user_name, password })
});

export const loginUser = async (user_name, password) => apiFetch("/api/auth/login", {
    method: 'POST',
    body: JSON.stringify({ user_name, password })
});

export const logoutUser = () => apiFetch("/api/auth/logout", {
    method: "POST"
});

export const fetchCurrentUser = () => apiFetch("/api/auth/me");
