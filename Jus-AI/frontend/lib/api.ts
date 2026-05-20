import axios from 'axios';
import { createClientBrowser } from './supabase-client';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add Authorization header with JWT token
apiClient.interceptors.request.use(async (config) => {
  const supabase = createClientBrowser();
  const { data: { session } } = await supabase.auth.getSession();
  
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }
  
  return config;
});

// Types for API responses
export interface UploadResponse {
  filename: string;
  file_size: number;
  page_count: number;
  price: number;
  file_id: string | null;
  message: string;
}

export interface AnalysisResponse {
  analysis: string;
  file_id: string;
}

export interface ChatMessage {
  role: string;
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  role: string;
}

export interface GeneratePetitionRequest {
  tipo_peca: string;
}

export interface GeneratePetitionResponse {
  petition: string;
  tipo_peca: string;
}

// API functions
export const api = {
  uploadFile: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await apiClient.post<UploadResponse>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },
  
  analyzeDocument: async (fileId: string): Promise<AnalysisResponse> => {
    const response = await apiClient.post<AnalysisResponse>(`/analyze/${fileId}`);
    return response.data;
  },
  
  chatWithDocument: async (fileId: string, messages: ChatMessage[]): Promise<ChatResponse> => {
    const response = await apiClient.post<ChatResponse>(`/chat/${fileId}`, { messages });
    return response.data;
  },
  
  generatePetition: async (fileId: string, tipoPeca: string): Promise<GeneratePetitionResponse> => {
    const response = await apiClient.post<GeneratePetitionResponse>(`/chat/${fileId}/gerar-minuta`, { tipo_peca: tipoPeca });
    return response.data;
  },
};

export default apiClient;
