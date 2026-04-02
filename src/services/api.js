import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// 🔥 AJOUT TRÈS IMPORTANT (TOKEN AUTO)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// =======================
// AUTH
// =======================

export const login = async (email, password) => {
  const response = await api.post("/login_check", {
    email: email,
    password: password,
  });

  return response.data;
};

// =======================
// MENUS TRAITEUR
// =======================

export const getTraiteurMenus = async () => {
  const response = await api.get("/traiteur/menus");
  return response.data;
};

export const createMenu = async (data) => {
  const response = await api.post("/traiteur/menus", data);
  return response.data;
};

export const deleteMenu = async (id) => {
  const response = await api.delete(`/traiteur/menus/${id}`);
  return response.data;
};

// =======================
// DEVIS CLIENT
// =======================

export const getClientQuotes = async () => {
  const response = await api.get("/client/quote-requests");
  return response.data;
};

// =======================
// DEVIS TRAITEUR
// =======================

export const getTraiteurQuotes = async () => {
  const response = await api.get("/traiteur/quote-requests");
  return response.data;
};

export default api;