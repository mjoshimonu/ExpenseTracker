import axios from "axios";

const API_BASE_URL=process.env.REACT_APP_API_BASE_URL || "http://localhost:5195";

export const apiClient=axios.create({baseURL: API_BASE_URL});

apiClient.interceptors.response.use(r=>r,(err) => {
    console.error("API Error:", err.response?.status, err.response?.data || err.message);
    return Promise.reject(err);
});