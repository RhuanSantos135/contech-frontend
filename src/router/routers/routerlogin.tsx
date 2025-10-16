import api from "../api";

export const login = async (username: string, password: string) => {
  let response = await api.post("/login", { username, password });
  return response.data;
};
