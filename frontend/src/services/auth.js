import API from "./api";

export const register = (data) => API.post("register/", data);

export const login = async (data) => {
  const res = await API.post("token/", data);

  localStorage.setItem("access", res.data.access);
  localStorage.setItem("refresh", res.data.refresh);

  return res;
};

export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};