import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

const login = async (data) => {
  const response = await axios.post(`${API_URL}/login`, data);
  return response.data;
};

const signup = async (data) => {
  const response = await axios.post(`${API_URL}/signup`, data);
  return response.data;
};

export default { login, signup };
