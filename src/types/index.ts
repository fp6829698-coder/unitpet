export interface Pet {
  id: string;
  name: string;
  age: string;
  breed: string;
  image: string;
  location: string;
  type: 'perro' | 'gato';
  size: 'pequeño' | 'mediano' | 'grande';
  gender: 'macho' | 'hembra';
  description?: string;
  contactInfo?: string;
  owner?: {
    id: string;
    name: string;
    email: string;
  };
  publishedAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  token: string;
  avatar?: string;
  bio?: string;
  location?: string;
  phone?: string;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  receiverId: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  petId?: string;
  petName?: string;
}

export interface AdoptionRequest {
  id: string;
  petId: string;
  requesterId: string;
  ownerId: string;
  status: 'pending' | 'accepted' | 'rejected';
  message: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
