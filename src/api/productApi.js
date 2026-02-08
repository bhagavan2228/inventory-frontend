import api from "./axiosConfig";

export const getProducts = () => api.get("/products");

export const addProduct = (data) =>
  api.post("/products", data);

export const stockIn = (id) =>
  api.post(`/products/${id}/stock-in?amount=1`);

export const stockOut = (id) =>
  api.post(`/products/${id}/stock-out?amount=1`);

export const getStockHistory = (id) =>
  api.get(`/stock/history/${id}`);
