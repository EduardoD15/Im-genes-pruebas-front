export interface Company {
  id: number;
  name: string;
  image?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface CompanyCreate {
  name: string;
  image?: File;
}

export interface CompanyUpdate {
  name?: string;
  image?: File;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  count?: number;
  errors?: Record<string, string[]>;
}

export interface SearchResponse extends ApiResponse<Company[]> {
  query: string;
  count: number;
}