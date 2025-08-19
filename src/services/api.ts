import axios from 'axios';
import type { Company, CompanyCreate, CompanyUpdate, ApiResponse, SearchResponse } from "../types/company.ts";

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const companyService = {
  // Obtener todas las empresas
  async getAll(): Promise<ApiResponse<Company[]>> {
    const response = await api.get<ApiResponse<Company[]>>('/companies/');
    return response.data;
  },

  // Obtener una empresa por ID
  async getById(id: number): Promise<ApiResponse<Company>> {
    const response = await api.get<ApiResponse<Company>>(`/companies/${id}/`);
    return response.data;
  },

  // Crear nueva empresa
  async create(company: CompanyCreate): Promise<ApiResponse<Company>> {
    const formData = new FormData();
    formData.append('name', company.name);
    if (company.image) {
      formData.append('image', company.image);
    }

    const response = await api.post<ApiResponse<Company>>('/companies/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Actualizar empresa completa
  async update(id: number, company: CompanyUpdate): Promise<ApiResponse<Company>> {
    const formData = new FormData();
    if (company.name) {
      formData.append('name', company.name);
    }
    if (company.image) {
      formData.append('image', company.image);
    }

    const response = await api.put<ApiResponse<Company>>(`/companies/${id}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Actualización parcial
  async partialUpdate(id: number, company: CompanyUpdate): Promise<ApiResponse<Company>> {
    const formData = new FormData();
    if (company.name) {
      formData.append('name', company.name);
    }
    if (company.image) {
      formData.append('image', company.image);
    }

    const response = await api.patch<ApiResponse<Company>>(`/companies/${id}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Eliminar empresa
  async delete(id: number): Promise<ApiResponse<null>> {
    const response = await api.delete<ApiResponse<null>>(`/companies/${id}/`);
    return response.data;
  },

  // Buscar empresas
  async search(query: string = ''): Promise<SearchResponse> {
    const response = await api.get<SearchResponse>('/companies/search/', {
      params: { q: query }
    });
    return response.data;
  },
};

export default api;