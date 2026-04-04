import { API } from '../constants';
import { ApiResponse, PaginatedResponse } from '../types';

export class ApiService {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = API.baseURL;
    this.timeout = API.timeout;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        data,
        success: true,
      };
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout');
        }
        throw error;
      }
      
      throw new Error('Unknown error occurred');
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
    });
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  async getPaginated<T>(
    endpoint: string,
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<PaginatedResponse<T>>> {
    const url = `${endpoint}?page=${page}&limit=${limit}`;
    return this.get<PaginatedResponse<T>>(url);
  }
}

export const apiService = new ApiService();

// Mock API implementation for development
export class MockApiService {
  private delay: number = 1000;

  private async simulateDelay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  async login(email: string, password: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    if (email === 'test@test.com' && password === 'password') {
      return {
        data: {
          user: {
            id: '1',
            name: 'Juan Pérez',
            email: 'test@test.com',
          },
          token: 'mock-jwt-token-' + Date.now(),
        },
        success: true,
      };
    }

    return {
      data: null,
      success: false,
      message: 'Credenciales inválidas',
    };
  }

  async register(name: string, email: string, password: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    return {
      data: {
        user: {
          id: '1',
          name: name,
          email: email,
        },
        token: 'mock-jwt-token-' + Date.now(),
      },
      success: true,
    };
  }

  async getPets(page: number = 1, limit: number = 20): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const mockPets = [
      {
        id: '1',
        name: 'Luna',
        age: '2 años',
        breed: 'Golden Retriever',
        image: 'https://via.placeholder.com/300x200/FFB6C1/000000?Text=Luna',
        location: 'Madrid',
        type: 'perro',
        size: 'grande',
        gender: 'hembra',
        description: 'Luna es una perrita muy juguetona y cariñosa',
        contactInfo: 'juan.perez@email.com',
        publishedAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Max',
        age: '3 años',
        breed: 'Labrador',
        image: 'https://via.placeholder.com/300x200/87CEEB/000000?Text=Max',
        location: 'Barcelona',
        type: 'perro',
        size: 'grande',
        gender: 'macho',
        description: 'Max es un perro enérgico y le encanta jugar',
        contactInfo: 'maria.garcia@email.com',
        publishedAt: new Date().toISOString(),
      },
    ];

    return {
      data: {
        data: mockPets,
        page: page,
        limit: limit,
        total: mockPets.length,
        totalPages: 1,
      },
      success: true,
    };
  }

  async getPetById(id: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const mockPet = {
      id: id,
      name: 'Luna',
      age: '2 años',
      breed: 'Golden Retriever',
      image: 'https://via.placeholder.com/300x200/FFB6C1/000000?Text=Luna',
      location: 'Madrid',
      type: 'perro',
      size: 'grande',
      gender: 'hembra',
      description: 'Luna es una perrita muy juguetona y cariñosa. Le encanta jugar con la pelota y salir a pasear. Es perfecta para familias con niños.',
      contactInfo: 'juan.perez@email.com',
      publishedAt: new Date().toISOString(),
      owner: {
        id: '1',
        name: 'Juan Pérez',
        email: 'juan.perez@email.com',
      },
    };

    return {
      data: mockPet,
      success: true,
    };
  }

  async createPet(petData: any): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const newPet = {
      ...petData,
      id: Date.now().toString(),
      publishedAt: new Date().toISOString(),
    };

    return {
      data: newPet,
      success: true,
    };
  }

  async getConversations(userId: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const mockConversations = [
      {
        id: '1',
        participantId: '2',
        participantName: 'María García',
        participantAvatar: 'https://via.placeholder.com/50x50/87CEEB/FFFFFF?Text=MG',
        lastMessage: 'Hola, me interesa tu mascota',
        lastMessageTime: new Date().toISOString(),
        unreadCount: 2,
        petId: '1',
        petName: 'Luna',
      },
    ];

    return {
      data: mockConversations,
      success: true,
    };
  }

  async getMessages(conversationId: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const mockMessages = [
      {
        id: '1',
        text: 'Hola, me interesa tu mascota',
        senderId: '2',
        receiverId: '1',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        isRead: false,
      },
      {
        id: '2',
        text: '¡Hola! Gracias por tu interés. ¿Tienes experiencia con Golden Retrievers?',
        senderId: '1',
        receiverId: '2',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        isRead: true,
      },
    ];

    return {
      data: mockMessages,
      success: true,
    };
  }

  async sendMessage(conversationId: string, message: string, senderId: string): Promise<ApiResponse<any>> {
    await this.simulateDelay();
    
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      senderId: senderId,
      receiverId: '2',
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    return {
      data: newMessage,
      success: true,
    };
  }
}

export const mockApiService = new MockApiService();
