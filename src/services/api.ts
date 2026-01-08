import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api", // change to your backend URL
});

export const fetchProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export default api;
