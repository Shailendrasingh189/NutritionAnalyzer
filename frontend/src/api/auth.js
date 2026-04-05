import { apiFetch } from "./client";

const signupApi = (payload) => {
  return apiFetch("/auth/signup", {
    method: "POST",
    // body: payload,
    body: JSON.stringify(payload),
  });
};

const loginApi = (payload) => {
  return apiFetch("/auth/login", {
    method: "POST",
    // body: payload,
    body: JSON.stringify(payload),
  });
};

const getMeApi = () => {
  return apiFetch("/auth/me", { method: "GET" });
};

export { signupApi, loginApi, getMeApi };
