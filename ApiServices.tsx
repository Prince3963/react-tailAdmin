import apiClient from "./ApiClient";

export const ApiServices = {
  async get<T>(url: string, params?: any): Promise<T> {
    const response = await apiClient.get<T>(url, { params });
    return response.data;
  },

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await apiClient.post<T>(url, data);
    return response.data;
  },
 
  async put<T>(url: string, data?: any): Promise<T> {
    //AllPromises
    const response = await apiClient.put<T>(url, data);
    return response.data;
  },

  async delete<T>(url: string): Promise<T> {
    const response = await apiClient.delete<T>(url);
    return response.data;
  },
};
