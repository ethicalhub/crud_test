import apiClient from "@/config/apiClient";
import { config } from "@/config/config";

const API_URL = `${config.api.baseURL}/posts`;

export const postService = {
  getAllPosts: async () => {
    const response = await apiClient.get(API_URL);
    return response.data;
  },

  getPostById: async (id) => {
    const response = await apiClient.get(`${API_URL}/${id}`);
    return response.data;
  },

  createPost: async (data) => {
    const response = await apiClient.post(API_URL, data);
    return response.data;
  },

  updatePost: async (id, data) => {
    const response = await apiClient.put(`${API_URL}/${id}`, data);
    return response.data;
  },

  //   updatePost: async (id, data) => {
  //     const response = await apiClient.put(`${API_URL}/${id}`, data);
  //     return response.data;
  //   },

  deletePost: async (id) => {
    const response = await apiClient.delete(`${API_URL}/${id}`);
    return response.data;
  },
};
