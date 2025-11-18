import axios from "axios";

const api = axios.create({
  baseURL: "https://flm-deeg.onrender.com",
});

export const getCompanies = () => api.get("/api/companies");
