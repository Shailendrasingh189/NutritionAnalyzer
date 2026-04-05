const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const apiFetch = async (path, options = {}) => {
  const token = localStorage.getItem("nutrition_auth_token");

  const res = await fetch(`${BASE_URL}${path}`, {
    // method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
    // body: options.body ? JSON.stringify(options.body) : null,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.message || "API request failed");
    error.details = data.errors || [];
    error.status = res.status;
    throw error;
  }

  return data;
};

export { apiFetch };
