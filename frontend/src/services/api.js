import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

export const translateText = (data) => API.post("/api/v1/translate", data);