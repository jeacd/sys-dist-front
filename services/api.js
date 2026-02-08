import axios from "axios";


const api = axios.create({
  baseURL: '/produtos'
});

export default api;