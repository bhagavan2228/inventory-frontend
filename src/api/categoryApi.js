import api from "./axiosConfig";

export const getCategories = () => api.get("/categories");

export const addCategory = (data) =>
  api.post("/categories", data);

export const deleteCategory = (id) =>
  api.delete(`/categories/${id}`);
