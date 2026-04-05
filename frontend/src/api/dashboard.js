import { apiFetch } from "./client";

const getDashboardSummaryApi = () => {
  return apiFetch("/dashboard/summary");
};

export { getDashboardSummaryApi };
