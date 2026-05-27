const API_BASE_URL = "http://localhost:3000/api";

const getToken = () => localStorage.getItem("01_token");

const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Ошибка запроса");
  }

  return data;
};

export const register = (userData) =>
  apiRequest("/users/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const login = (credentials) =>
  apiRequest("/users/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const getCurrentUser = () =>
  apiRequest("/users/", {
    method: "GET",
  });

export const createApplication = (appData) =>
  apiRequest("/applications", {
    method: "POST",
    body: JSON.stringify(appData),
  });

export const updateApplicationStatus = (id, status) =>
  apiRequest(`/applications/${id}`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });

export const getAllApplications = () =>
  apiRequest("/applications/all", {
    method: "GET",
  });

export const getUserApplications = () =>
  apiRequest("/applications/my", {
    method: "GET",
  });

export const createComment = (commentData) =>
  apiRequest("/comments", {
    method: "POST",
    body: JSON.stringify(commentData),
  });
